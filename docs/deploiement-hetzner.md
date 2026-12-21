# Déploiement sur Hetzner Cloud

Architecture : un VPS Hetzner (Allemagne ou Finlande) qui fait tourner deux conteneurs via Docker Compose.

```
Internet ──443/80──▶ Caddy (HTTPS Let's Encrypt, HTTP/3) ──réseau interne──▶ web (Next.js standalone, non-root, lecture seule)
```

Le pipeline : `push main` → **CI** (lint, format, types, tests, build, SonarQube + quality gate) → **Deploy** (image Docker → GHCR → `docker compose pull && up -d` en SSH).

---

## 1. Créer le serveur

1. Console Hetzner Cloud → _Add Server_ : **Ubuntu 24.04**, emplacement **Falkenstein / Nuremberg (DE)** ou **Helsinki (FI)**, type **CX22** (2 vCPU, 4 Go) suffisant.
2. _SSH keys_ : ajoutez **votre clé publique** (n’activez pas de mot de passe root).
3. _Firewalls_ : créez un pare-feu Hetzner (voir §3) et attachez-le au serveur.
4. Activez les **Backups** (ou des snapshots réguliers).
5. DNS : enregistrements `A` (et `AAAA`) de `votre-domaine.fr` et `www.votre-domaine.fr` vers l’IP du serveur.

## 2. Durcissement du système

Connectez-vous en root **une seule fois**, pour créer l’utilisateur d’administration :

```bash
adduser --disabled-password --gecos "" admin
usermod -aG sudo admin
install -d -m 700 -o admin -g admin /home/admin/.ssh
cp /root/.ssh/authorized_keys /home/admin/.ssh/ && chown admin:admin /home/admin/.ssh/authorized_keys
passwd admin   # mot de passe pour sudo uniquement
```

### SSH : clé uniquement

`/etc/ssh/sshd_config.d/99-hardening.conf` :

```
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AuthenticationMethods publickey
MaxAuthTries 3
LoginGraceTime 20
X11Forwarding no
AllowTcpForwarding no
AllowUsers admin deploy
```

```bash
sshd -t && systemctl restart ssh   # testez une 2e connexion AVANT de fermer la session
```

### Mises à jour automatiques

```bash
apt update && apt full-upgrade -y
apt install -y unattended-upgrades
dpkg-reconfigure -plow unattended-upgrades
# Redémarrage automatique si un noyau l'exige :
echo 'Unattended-Upgrade::Automatic-Reboot "true";
Unattended-Upgrade::Automatic-Reboot-Time "04:00";' > /etc/apt/apt.conf.d/52auto-reboot
```

### fail2ban

```bash
apt install -y fail2ban
cat > /etc/fail2ban/jail.d/sshd.local <<'CONF'
[sshd]
enabled  = true
backend  = systemd
maxretry = 4
findtime = 10m
bantime  = 1h
CONF
systemctl enable --now fail2ban
fail2ban-client status sshd
```

## 3. Pare-feu (double couche)

**Pare-feu Hetzner Cloud** (bloque avant même d’atteindre le serveur) — règles entrantes :

| Protocole | Port | Source                                                             |
| --------- | ---- | ------------------------------------------------------------------ |
| TCP       | 22   | votre IP fixe (ou plage IP de GitHub Actions si déploiement auto¹) |
| TCP       | 80   | Any                                                                |
| TCP       | 443  | Any                                                                |
| UDP       | 443  | Any (HTTP/3)                                                       |

**UFW** sur le serveur :

```bash
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp
ufw enable
```

> ⚠️ Docker publie ses ports en contournant UFW. Ici, seul Caddy publie des ports (80/443) ; le conteneur Next.js n’est exposé que sur le réseau interne Docker. N’ajoutez jamais `ports:` au service `web`. Le pare-feu Hetzner reste la barrière fiable.
>
> ¹ Les runners GitHub ont des IP variables : soit vous ouvrez le port 22 plus largement (clé SSH + fail2ban protègent), soit vous utilisez un runner auto-hébergé ou un tunnel (Tailscale).

## 4. Docker et utilisateur de déploiement

```bash
curl -fsSL https://get.docker.com | sh
adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy          # ⚠️ équivalent root : clé dédiée, utilisée par la CI uniquement
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
# collez la clé publique de déploiement dans /home/deploy/.ssh/authorized_keys (chmod 600)
install -d -o deploy -g deploy /opt/brivelix
```

Journaux Docker limités : `/etc/docker/daemon.json`

```json
{
  "log-driver": "json-file",
  "log-opts": { "max-size": "10m", "max-file": "5" },
  "no-new-privileges": true
}
```

```bash
systemctl restart docker
```

## 5. Fichiers sur le serveur

En tant que `deploy`, dans `/opt/brivelix` :

```bash
scp deploy/docker-compose.yml deploy/Caddyfile deploy@SERVEUR:/opt/brivelix/
```

`/opt/brivelix/.env` (`chmod 600`) — voir `.env.example` :

```
DOMAIN=votre-domaine.fr
IMAGE=ghcr.io/votre-compte/brivelix:latest
RESEND_API_KEY=re_...
BRIEF_TO_EMAIL=contact@votre-domaine.fr
BRIEF_FROM_EMAIL=Brivelix <brief@votre-domaine.fr>
```

Si le paquet GHCR est **privé**, connectez le serveur au registre avec un token GitHub (_fine-grained_, permission `read:packages` uniquement) :

```bash
echo "$GHCR_TOKEN" | docker login ghcr.io -u votre-compte --password-stdin
```

Premier démarrage :

```bash
docker compose pull && docker compose up -d
docker compose ps && docker compose logs -f caddy   # le certificat est obtenu en quelques secondes
```

## 6. Secrets et variables GitHub

_Settings › Secrets and variables › Actions_ :

| Nom                   | Type     | Valeur                                                                                    |
| --------------------- | -------- | ----------------------------------------------------------------------------------------- |
| `HETZNER_HOST`        | secret   | IP ou nom du serveur                                                                      |
| `HETZNER_USER`        | secret   | `deploy`                                                                                  |
| `HETZNER_SSH_KEY`     | secret   | clé **privée** ed25519 dédiée au déploiement (`ssh-keygen -t ed25519 -C deploy-brivelix`) |
| `HETZNER_KNOWN_HOSTS` | secret   | sortie de `ssh-keyscan -t ed25519 SERVEUR` (vérifiez l’empreinte !)                       |
| `SONAR_TOKEN`         | secret   | jeton SonarCloud (analyse sautée s’il est absent)                                         |
| `SITE_URL`            | variable | `https://votre-domaine.fr`                                                                |

Créez aussi l’environnement **production** (_Settings › Environments_) et, comme le dépôt est public, verrouillez-le :

- **Required reviewers** : vous-même, pour valider chaque déploiement ;
- **Deployment branches and tags** : _Selected branches_ → `main` uniquement.

Dans _Settings › Actions › General_, réglez aussi _Fork pull request workflows_ sur **Require approval for all external contributors**.

Le workflow `Deploy` ne construit l’image qu’après une CI verte sur un **push** vers `main` de ce dépôt (jamais pour une PR venant d’un fork), puis déploie l’image par son digest (`ghcr.io/…@sha256:…`) et non par `latest`.

Après toute modification de `deploy/Caddyfile` ou `deploy/docker-compose.yml`, recopiez-les sur le serveur (`scp`, voir plus haut) puis `docker compose up -d` : le workflow ne les envoie pas.

## 7. Exploitation

| Action                | Commande                                                             |
| --------------------- | -------------------------------------------------------------------- |
| Voir l’état           | `docker compose ps`                                                  |
| Journaux              | `docker compose logs -f web`                                         |
| Revenir à une version | `IMAGE=ghcr.io/votre-compte/brivelix:<sha> docker compose up -d web` |
| Redéployer à la main  | onglet _Actions › Deploy › Run workflow_                             |

Le rate limiting du formulaire est en mémoire (5 envois / 10 min par IP ou préfixe IPv6 /64, 30 requêtes / 10 min, 50 envois / heure au total) : adapté à un seul conteneur `web`. Si vous en lancez plusieurs, branchez Redis (voir `lib/rate-limit.ts`).

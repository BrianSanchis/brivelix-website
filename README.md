# Brivelix — site vitrine

Site vitrine du studio Brivelix : page d’accueil one-page (`/`), approche sécurité (`/securite`), questionnaire « Démarrer un projet » (`/demarrer`) et mentions légales (`/mentions-legales`).

**Stack** : Next.js 16 (App Router, Cache Components, sortie standalone) · TypeScript strict · Tailwind CSS 4 · zod · Resend. Polices JetBrains Mono + Inter via `next/font`.

## Installation

```bash
npm install
cp .env.example .env.local   # puis renseignez les variables
npm run dev                  # http://localhost:3000
```

| Script                        | Rôle                                     |
| ----------------------------- | ---------------------------------------- |
| `npm run dev`                 | serveur de développement                 |
| `npm run build` / `npm start` | build et serveur de production           |
| `npm run lint`                | ESLint                                   |
| `npm run typecheck`           | vérification TypeScript                  |
| `npm run format`              | Prettier (avec tri des classes Tailwind) |

## Variables d’environnement

| Variable               | Obligatoire | Description                                                     |
| ---------------------- | ----------- | --------------------------------------------------------------- |
| `RESEND_API_KEY`       | en prod     | Clé API Resend. Absente en dev : le brief est loggé en console. |
| `BRIEF_TO_EMAIL`       | en prod     | Destinataire(s) des briefs (séparés par des virgules).          |
| `BRIEF_FROM_EMAIL`     | non         | Expéditeur, sur un domaine vérifié dans Resend.                 |
| `NEXT_PUBLIC_SITE_URL` | recommandé  | URL publique (sitemap, robots, Open Graph).                     |

Aucune clé n’est exposée côté client : seul `NEXT_PUBLIC_SITE_URL` est public.

## Déploiement (Hetzner Cloud)

Le site est construit en **image Docker** (`output: "standalone"`, utilisateur non-root, système de fichiers en lecture seule) et servi derrière **Caddy** (HTTPS Let’s Encrypt automatique) sur un VPS Hetzner en Allemagne ou en Finlande.

| Fichier                        | Rôle                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `Dockerfile`                   | build multi-étapes, image `node:24-alpine` minimale                                        |
| `deploy/docker-compose.yml`    | services `web` (Next.js) et `caddy`, durcis (`read_only`, `cap_drop`, `no-new-privileges`) |
| `deploy/Caddyfile`             | reverse proxy, redirection `www`, compression                                              |
| `.github/workflows/ci.yml`     | lint, format, types, tests, build, SonarQube + quality gate                                |
| `.github/workflows/deploy.yml` | après une CI verte sur `main` : image → GHCR → déploiement SSH                             |
| `.github/dependabot.yml`       | mises à jour npm, GitHub Actions et Docker                                                 |

👉 **Procédure complète et durcissement du VPS** (SSH par clé, pare-feu Hetzner + UFW, fail2ban, mises à jour automatiques) : [`docs/deploiement-hetzner.md`](docs/deploiement-hetzner.md).

Tester l’image en local :

```bash
docker build -t brivelix .
docker run --rm -p 3000:3000 --env-file .env.local brivelix
```

### Rate limiting

`lib/rate-limit.ts` limite, en mémoire, à 5 envois valides / 10 min par IP (préfixe /64 en IPv6), 30 requêtes / 10 min par IP et 50 envois / heure au total. Les requêtes invalides et les échecs d’envoi ne consomment pas le quota d’envoi. Adapté à un seul conteneur ; avec plusieurs instances, implémentez l’interface `RateLimiter` avec Redis et retournez-la dans `getRateLimiters()`.

## Qualité

- `npm test` : tests unitaires (Vitest) de la validation, de l’échappement, du rate limiting et du récapitulatif.
- SonarCloud : renseignez `sonar-project.properties` et le secret `SONAR_TOKEN`. Sans lui, l’étape est sautée.

## Où modifier quoi

| Contenu                                                                               | Fichier                                                                                                    |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Textes généraux, nav, hero, sécurité, contact, email, liens sociaux, délai de réponse | `content/site.ts`                                                                                          |
| Méthode (4 étapes)                                                                    | `content/method.ts`                                                                                        |
| Projets (cartes + captures)                                                           | `content/projects.ts` — captures dans `public/projects/…`                                                  |
| Stack                                                                                 | `content/stack.ts`                                                                                         |
| Parcours (profil + frise)                                                             | `content/timeline.ts` — photo dans `public/brian.jpg`                                                      |
| Questionnaire : étapes, questions, options, champs, budgets, messages                 | `content/brief.ts`                                                                                         |
| Mentions légales (éditeur, SIRET, adresse, puis `ready: true`)                        | `content/legal.ts`                                                                                         |
| Section Sécurité : cadenas et sphère chiffrée                                         | `public/LockTop.png`, `public/LockMain.png`, `public/encryption.webm`                                      |
| Couleurs, effets (gloss, glass, grain…)                                               | `app/globals.css`                                                                                          |
| Logo, dégradé, grain                                                                  | `public/brivelix-mark.svg` (+ `components/ui/BrivelixMark.tsx`), `public/gradient.jpg`, `public/grain.png` |

Les variantes de la sphère chiffrée se régénèrent depuis `public/encryption.webm` (1080p) avec ffmpeg :

```bash
ffmpeg -i encryption.webm -vf scale=-2:720 -c:v libvpx-vp9 -b:v 0 -crf 38 -an encryption-720.webm
ffmpeg -i encryption.webm -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -an encryption.mp4
ffmpeg -i encryption.webm -vf scale=-2:720 -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart -an encryption-720.mp4
ffmpeg -ss 1.2 -i encryption.webm -frames:v 1 -vf scale=-2:720 -q:v 6 encryption-poster.jpg
```

Le questionnaire est **piloté par la configuration** : ajouter une étape, un champ ou une option dans `content/brief.ts` met à jour automatiquement l’affichage, la validation (client et serveur), le récapitulatif et l’email. Gardez les `name` / `id` uniques.

Typographie française : utilisez ` ` (espace insécable) avant `? ! : ;` et l’apostrophe typographique `’`.

## Sécurité

- **Validation zod partagée** (`lib/brief-schema.ts`, générée depuis `content/brief.ts`), longueurs maximales sur tous les champs, taille de requête limitée.
- **Anti-spam** : honeypot invisible + rejet silencieux des envois < 3 s après l’affichage.
- **Rate limiting** par IP (voir ci-dessus), vérification de l’`Origin`, `Content-Type` imposé.
- **Email** : contenu échappé (`lib/escape-html.ts`), `reply-to` = email du prospect.
- **En-têtes** (`next.config.ts`) : CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`, `X-Frame-Options`, HSTS, COOP.
  Les pages étant pré-rendues statiquement, la CSP autorise `'unsafe-inline'` pour les scripts d’hydratation de Next.js. Pour une CSP à nonce, passez par un `proxy.ts` (rendu dynamique, voir la doc Next.js « Content Security Policy »).

## Checklist : à remplir avant la mise en ligne

- [ ] `content/site.ts` : `url` ou `NEXT_PUBLIC_SITE_URL` → domaine définitif
- [ ] `content/projects.ts` : 3 × **[CATÉGORIE]**, **[ANNÉE]**, **[NOM DU PROJET]**, **[Une phrase…]** + captures (`image`, `imageAlt`)
- [ ] `content/timeline.ts` : **[DATES]** (Clayens NP, CPE Lyon)
- [ ] `public/brian.jpg` : photo portrait 4/5 (sinon placeholder dégradé)
- [ ] `app/mentions-legales/page.tsx` : **[RAISON SOCIALE]**, **[FORME JURIDIQUE]**, **[CAPITAL]**, **[ADRESSE]**, **[NUMÉRO RCS]**, **[SIRET]**, **[NUMÉRO TVA]**, **[NOM DU DIRECTEUR DE LA PUBLICATION]**, **[DURÉE DE CONSERVATION À PRÉCISER]**
- [ ] `content/pricing.ts` : **[MENTION TVA]** (ex. « TVA non applicable, art. 293 B du CGI »)
- [ ] `sonar-project.properties` : **[ORGANISATION SONARCLOUD]**, **[CLE DU PROJET SONARCLOUD]**
- [ ] Serveur : `/opt/brivelix/.env` (`DOMAIN`, `IMAGE`, `RESEND_API_KEY`, `BRIEF_TO_EMAIL`, `BRIEF_FROM_EMAIL`)
- [ ] GitHub : secrets `HETZNER_HOST`, `HETZNER_USER`, `HETZNER_SSH_KEY`, `HETZNER_KNOWN_HOSTS`, `SONAR_TOKEN` et variable `SITE_URL`

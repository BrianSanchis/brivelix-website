# Solvix — site vitrine

Site vitrine du studio Solvix : page d’accueil one-page (`/`), questionnaire « Démarrer un projet » (`/demarrer`) et mentions légales (`/mentions-legales`).

**Stack** : Next.js 16 (App Router, Cache Components) · TypeScript strict · Tailwind CSS 4 · zod · Resend. Polices JetBrains Mono + Inter via `next/font`.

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

## Déploiement sur Vercel

1. Poussez le dépôt sur GitHub puis importez-le dans Vercel (framework détecté automatiquement).
2. Dans _Settings › Environment Variables_, ajoutez les variables ci-dessus.
3. Dans Resend, vérifiez votre domaine (DNS) et utilisez-le dans `BRIEF_FROM_EMAIL`.
4. Déployez, puis testez le questionnaire de bout en bout.

### Rate limiting en production

`lib/rate-limit.ts` limite à 5 envois / 10 min par IP. L’implémentation par défaut est **en mémoire** : sur Vercel, chaque instance serverless a son propre compteur. Pour une limite globale, branchez un store partagé :

```bash
npm i @upstash/ratelimit @upstash/redis
```

puis implémentez l’interface `RateLimiter` avec `Ratelimit.slidingWindow(5, "10 m")` et retournez-la dans `getRateLimiter()` lorsque `UPSTASH_REDIS_REST_URL` est défini.

## Où modifier quoi

| Contenu                                                                               | Fichier                                                                                                |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Textes généraux, nav, hero, sécurité, contact, email, liens sociaux, délai de réponse | `content/site.ts`                                                                                      |
| Services                                                                              | `content/services.ts`                                                                                  |
| Méthode (4 étapes)                                                                    | `content/method.ts`                                                                                    |
| Projets (cartes + captures)                                                           | `content/projects.ts` — captures dans `public/projects/…`                                              |
| Stack                                                                                 | `content/stack.ts`                                                                                     |
| Parcours (profil + frise)                                                             | `content/timeline.ts` — photo dans `public/brian.jpg`                                                  |
| Questionnaire : étapes, questions, options, champs, budgets, messages                 | `content/brief.ts`                                                                                     |
| Mentions légales                                                                      | `app/mentions-legales/page.tsx`                                                                        |
| Section Sécurité : cadenas et sphère chiffrée                                         | `public/LockTop.png`, `public/LockMain.png`, `public/encryption.webm`                                  |
| Couleurs, effets (gloss, glass, grain…)                                               | `app/globals.css`                                                                                      |
| Logo, dégradé, grain                                                                  | `public/solvix-mark.svg` (+ `components/ui/SolvixMark.tsx`), `public/gradient.jpg`, `public/grain.png` |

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

- [ ] `content/site.ts` : `email` → **[VOTRE EMAIL]**
- [ ] `content/site.ts` : `github` → **[LIEN GITHUB]** (utilisé aussi dans la carte Parcours)
- [ ] `content/site.ts` : `responseDelay` → **[DÉLAI DE RÉPONSE]** (ex. « 48 h »)
- [ ] `content/site.ts` : `url` ou `NEXT_PUBLIC_SITE_URL` → domaine définitif
- [ ] `content/projects.ts` : 3 × **[CATÉGORIE]**, **[ANNÉE]**, **[NOM DU PROJET]**, **[Une phrase…]** + captures (`image`, `imageAlt`)
- [ ] `content/brief.ts` : fourchettes **[MOINS DE X k€]**, **[X – Y k€]**, **[Y – Z k€]**, **[PLUS DE Z k€]**
- [ ] `content/timeline.ts` : **[DATES]** (Clayens NP, CPE Lyon)
- [ ] `public/brian.jpg` : photo portrait 4/5 (sinon placeholder dégradé)
- [ ] `app/mentions-legales/page.tsx` : **[RAISON SOCIALE]**, **[FORME JURIDIQUE]**, **[CAPITAL]**, **[ADRESSE]**, **[NUMÉRO RCS]**, **[SIRET]**, **[NUMÉRO TVA]**, **[NOM DU DIRECTEUR DE LA PUBLICATION]**, **[DURÉE DE CONSERVATION À PRÉCISER]**
- [ ] Variables Vercel : `RESEND_API_KEY`, `BRIEF_TO_EMAIL`, `BRIEF_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`
- [ ] (optionnel) Rate limiting partagé Upstash / Vercel KV

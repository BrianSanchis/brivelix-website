# syntax=docker/dockerfile:1.7
# Image de production Brivelix : build multi-étapes, exécution non-root.

ARG NODE_VERSION=24-alpine

# --- 1. Dépendances ---------------------------------------------------------
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# --- 2. Build ---------------------------------------------------------------
FROM node:${NODE_VERSION} AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# URL publique : intégrée au build (sitemap, Open Graph, métadonnées).
ARG NEXT_PUBLIC_SITE_URL=https://brivelix.fr
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# --- 3. Exécution -----------------------------------------------------------
FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Utilisateur dédié sans privilèges ni shell de connexion.
RUN addgroup -S -g 1001 nextjs && adduser -S -u 1001 -G nextjs -H -s /sbin/nologin nextjs

# Seuls les fichiers nécessaires à l'exécution, en lecture seule pour l'utilisateur.
COPY --from=build --chown=root:root /app/.next/standalone ./
COPY --from=build --chown=root:root /app/.next/static ./.next/static
COPY --from=build --chown=root:root /app/public ./public
# Cache Next.js (images optimisées) : seul dossier inscriptible.
RUN mkdir -p .next/cache && chown nextjs:nextjs .next/cache

USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO /dev/null http://127.0.0.1:3000/robots.txt || exit 1
CMD ["node", "server.js"]

# Compilation depuis les sources (résultat indépendant de l'architecture).
FROM --platform=$BUILDPLATFORM node:24-alpine AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

FROM node:24-alpine
# tini transmet l'arrêt du conteneur à Node.
RUN apk add --no-cache tini
WORKDIR /app
COPY --from=build /src/standalone ./
# Les parties sont enregistrées dans /app/data : à placer sur un volume persistant.
RUN mkdir data && chown node:node data
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
USER node
VOLUME /app/data
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD wget -q -O /dev/null "http://127.0.0.1:$PORT/" || exit 1
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "demarrer.mjs"]

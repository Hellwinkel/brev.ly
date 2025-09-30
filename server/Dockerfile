FROM node:22.20 AS base

RUN npm i -g pnpm

FROM base AS dependencies

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./

RUN pnpm install

FROM base AS build

WORKDIR /usr/src/app

COPY . .
COPY --from=dependencies /usr/src/app/node_modules ./node_modules

RUN pnpm build
RUN pnpm prune --prod

FROM node:22-alpine3.21

USER 1000

WORKDIR /usr/src/app

COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/package.json ./package.json

# Copia a pasta drizzle e o script de migrations para uma futura implementação de db:migrate:prod no pipeline
COPY --from=build /usr/src/app/drizzle ./drizzle
COPY --from=build /usr/src/app/dist/scripts/migrate.mjs ./migrate.mjs

EXPOSE 3333

CMD ["node", "dist/server.mjs"]
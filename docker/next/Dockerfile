FROM oven/bun:1-alpine AS builder

WORKDIR /app

COPY package.json bun.lock /app/

RUN bun install --frozen-lockfile

COPY . /app

RUN bun run build


FROM node:26-alpine

WORKDIR /app

ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN adduser -D -H -g '' app

# Standalone-Server (output: 'standalone' in next.config.ts) plus statische Assets
COPY --from=builder --chown=app:app /app/.next/standalone /app
COPY --from=builder --chown=app:app /app/.next/static /app/.next/static
COPY --from=builder --chown=app:app /app/public /app/public

USER app

EXPOSE 3000

CMD ["node", "server.js"]

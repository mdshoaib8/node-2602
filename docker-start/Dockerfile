# syntax=docker/dockerfile:1

FROM node:26-slim AS base
WORKDIR /app

# Install only production dependencies (cached unless lockfile/manifest changes)
FROM base AS deps
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

# Production runtime image
FROM base AS runner
ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json index.js ./

USER node
EXPOSE 3000
CMD ["npx", "nodemon", "index.js"]
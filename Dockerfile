# syntax=docker/dockerfile:1

FROM node:22-alpine AS builder

WORKDIR /app

COPY apps/backend/package*.json ./apps/backend/
RUN npm ci --prefix apps/backend

COPY apps/backend/tsconfig.json ./apps/backend/
COPY apps/backend/src ./apps/backend/src
RUN npm run build --prefix apps/backend

FROM node:22-alpine AS runner

ENV NODE_ENV=production
ENV PORT=3001

WORKDIR /app

COPY apps/backend/package*.json ./apps/backend/
RUN npm ci --omit=dev --prefix apps/backend && npm cache clean --force

COPY --from=builder /app/apps/backend/dist ./apps/backend/dist

WORKDIR /app/apps/backend

EXPOSE 3001

CMD ["npm", "run", "start"]

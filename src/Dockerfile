#Deps
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json .npmrc ./
RUN node -v
RUN npm install

# Builder
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

# Runner

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
# ENV NODE_OPTIONS --openssl-legacy-provider 

# RUN addgroup -g 1001 -S nodejs
# RUN adduser -S nextjs -u 1001
RUN apk add curl
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
#COPY --from=builder /app/package-lock.json ./package-lock.json
COPY --from=builder /app/.npmrc ./.npmrc
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/server.js ./server.js
COPY --from=builder /app/.env ./.env
COPY --from=builder /app/code-options.ts ./code-options.ts
COPY --from=builder /app/nrSourceMapping.js ./nrSourceMapping.js
EXPOSE 3000
ENV PORT 3000
CMD ["node", "server.js"]
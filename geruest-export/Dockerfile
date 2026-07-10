# ============================================================
# GerüstWerk Rhein-Main — Container-Build
# Eine Origin: Express liefert API (/api/*) und das gebaute Frontend (dist/).
# node:20-slim (Debian/glibc): better-sqlite3 zieht vorgebaute Binaries,
# Kompilieren aus Quellcode entfällt (keine Build-Tools nötig).
# ============================================================

# Stage 1: Frontend bauen
FROM node:20-slim AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Produktions-Server
FROM node:20-slim
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json* ./
RUN npm ci --omit=dev && npm cache clean --force

COPY server/ ./server/
COPY --from=build /app/dist ./dist

EXPOSE 8080
CMD ["node", "server/index.js"]

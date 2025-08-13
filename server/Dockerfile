# === Build (TS -> JS) ===
FROM node:24-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig*.json ./
COPY src ./src
RUN npm run build

# === Production Runner ===
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production

# Ставим только прод-зависимости
COPY package*.json ./
RUN npm ci --omit=dev

# Копируем собранный JS
COPY --from=build /app/dist ./dist

# Если нужны runtime-ресурсы, раскомментируй и добавь:
# COPY prisma ./prisma
# RUN npx prisma generate

# Если использешь bcrypt/sharp и т.п., можно добавить:
# RUN apk add --no-cache python3 make g++

EXPOSE 3000
CMD ["node", "dist/index.js"]

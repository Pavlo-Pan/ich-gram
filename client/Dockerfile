# === Build ===
FROM node:24-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Vite автоматически подхватит .env.production
COPY . .
RUN npm run build

# === Serve ===
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html

# (опционально) если SPA с React Router — раскомментируй и положи свой nginx.conf:
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

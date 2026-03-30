# ---------- build stage ----------
FROM node:24.12.0-alpine AS build

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

WORKDIR /app

# зависимости (кеш)
COPY package.json yarn.lock ./
RUN yarn install

# сборка
COPY . .
RUN yarn build


# ---------- runtime stage ----------
FROM nginx:1.27-alpine AS runtime

# SPA config (если не нужен — убери и будет дефолт nginx)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Vite обычно dist, CRA обычно build (поменяй при необходимости)
COPY --from=build /app/out /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

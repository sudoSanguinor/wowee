# Build www/ with Node, then serve it with nginx.
FROM node:22-alpine AS build
WORKDIR /app
COPY . .
RUN node scripts/build.mjs

FROM nginx:1.29-alpine
COPY --from=build /app/www /usr/share/nginx/html
EXPOSE 80

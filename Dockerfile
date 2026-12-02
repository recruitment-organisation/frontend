FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build -- --configuration production


FROM nginx:alpine

COPY --from=build /app/dist/recruitment-app/browser /usr/share/nginx/html

COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY docker-entrypoint.d/15-dns-resolver.envsh /docker-entrypoint.d/15-dns-resolver.envsh


EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

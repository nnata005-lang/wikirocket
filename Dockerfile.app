# ---- build stage ----
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# ako koristiš env za build:
# ARG NEXT_PUBLIC_WIKI_API=https://en.wikipedia.org/w/api.php
# ENV NEXT_PUBLIC_WIKI_API=$NEXT_PUBLIC_WIKI_API
RUN npm run build

# ---- runtime stage ----
FROM node:18-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
# samo minimalno što treba u runtime
COPY --from=build /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
# ako koristiš next.config.js, kopiraj ga:
COPY --from=build /app/next.config.* ./
EXPOSE 3000
CMD ["npm", "start"]

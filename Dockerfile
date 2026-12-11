FROM node:22-alpine AS test

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm test

FROM node:22-alpine AS production

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=test /app/app.js ./

EXPOSE 3001

CMD ["node", "app.js"]

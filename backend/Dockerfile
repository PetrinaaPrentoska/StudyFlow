
FROM node:22-alpine

WORKDIR /app/backend

COPY backend/package*.json ./

RUN npm install --omit=dev

COPY backend/ ./

COPY part1/ /app/part1/

EXPOSE 5000

CMD ["npm", "start"]

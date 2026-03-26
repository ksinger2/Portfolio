FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3410
ENV PORT=3410
CMD ["node_modules/.bin/next", "start", "-H", "0.0.0.0", "-p", "3410"]

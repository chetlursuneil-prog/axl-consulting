# Minimal Dockerfile for the AXL Consulting Node app
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
ENV NODE_ENV=production
EXPOSE 8000
CMD [ "node", "server/index.js" ]

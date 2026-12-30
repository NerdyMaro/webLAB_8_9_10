FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

# package files first so the install step is cached
COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

# not root , safer
USER node

EXPOSE 5000
CMD ["node", "server.js"]

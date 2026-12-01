FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY local.js ./
COPY return/ ./return/
COPY opencall/ ./opencall/
USER node
EXPOSE 2224
CMD ["node", "local.js"]

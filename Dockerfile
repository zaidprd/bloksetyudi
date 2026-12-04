FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build
ENV NODE_ENV=production SIMETRI_BIND_HOST=0.0.0.0 SIMETRI_DATA_DIR=/data
USER node
CMD ["npm", "start"]
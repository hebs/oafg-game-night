FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV PORT=8787 DATA_FILE=/data/wheels.json
EXPOSE 8787
CMD ["npm", "start"]

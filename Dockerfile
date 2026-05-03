# Etapa 1: Build 
# TODAS las dependencias (devDependencies incluidas) para compilar TypeScript
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Etapa 2: Producción
# Imagen final limpia, solo con lo necesario para ejecutar
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

# Copiamos solo el dist compilado de la etapa anterior
COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/main"]
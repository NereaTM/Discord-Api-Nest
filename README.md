# Discord API

Backend de una plataforma de comunicación en tiempo real inspirada en Discord, construida con NestJS y PostgreSQL.

## Requisitos

- Node.js 18+
- Docker y Docker Compose
- npm

## Instalación

```bash
npm install
```

## Entorno de desarrollo

### 1. Levantar la base de datos
```bash
make db-up
```

### 2. Arrancar el servidor
```bash
make dev
```

### 3. Acceder a la API
- API: http://localhost:3000/api
- Swagger: http://localhost:3000/api/docs

## Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `make db-up` | Levanta PostgreSQL en Docker |
| `make db-down` | Para PostgreSQL |
| `make dev` | Arranca el servidor en modo desarrollo |
| `make logs` | Ver logs de Docker |
| `make reset` | Borra todo y empieza de cero |
| `make prod-up` | Levanta el entorno de producción |
| `make prod-down` | Para el entorno de producción |

## Probar la API

1. Abre Swagger en http://localhost:3000/api/docs
2. Regístrate en `POST /auth/register`
3. Haz login en `POST /auth/login` y copia el token
4. Pulsa **Authorize** arriba a la derecha y pega el token
5. Ya puedes usar las rutas protegidas

## Estructura del proyecto

```
src/
├── auth/          → registro, login, JWT, guards
├── users/         → gestión de usuarios
├── guilds/        → servidores (próximamente)
├── channels/      → canales (próximamente)
└── messages/      → mensajes (próximamente)
```

## Comprobar mensajes cifrados
```
    docker exec -it discord_db_dev psql -U discord_user -d discord_db
    SELECT id, content FROM messages;
```
---
Proyecto escolar de DAM Curso 2025–2026
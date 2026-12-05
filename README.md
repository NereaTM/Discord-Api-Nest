# Discord · API REST

Backend inspirado en Discord para gestionar usuarios, servidores, canales y mensajes, desarrollado con NestJS y PostgreSQL.

## Tecnologías utilizadas

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeORM](https://img.shields.io/badge/TypeORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)

## Funcionalidades

- Registro e inicio de sesión con JWT y contraseñas protegidas mediante bcrypt.
- Gestión de usuarios, servidores, canales y mensajes.
- Consulta de mensajes por canal.
- Guards de autenticación y comprobación del propietario para eliminar servidores y canales.
- Cifrado AES del contenido de los mensajes antes de almacenarlos.
- Validación de DTOs y documentación interactiva con Swagger.
- Tests unitarios de servicios y controladores con Jest.

## Organización

Arquitectura modular con `auth`, `users`, `guilds`, `channels` y `messages`. Cada módulo separa controladores, servicios, DTOs y entidades de persistencia con TypeORM.

## Instalación y ejecución

Requiere Node.js 20 o superior y Docker con Docker Compose.

```bash
git clone https://github.com/NereaTM/Discord-Api-Nest.git
cd Discord-Api-Nest
npm install
```

Revisa `.env.dev` y configura la conexión a PostgreSQL y las claves `JWT_SECRET` y `ENCRYPTION_KEY`.

Inicia la base de datos y la API:

```bash
docker compose -f docker-compose-dev.yml up -d
npm run start:dev
```

Swagger está disponible en `http://localhost:3000/api/docs`.

Para probar las rutas protegidas:

1. Regístrate en `POST /api/auth/register`.
2. Inicia sesión en `POST /api/auth/login`.
3. Copia el `access_token` y úsalo en el botón **Authorize** de Swagger.

## Tests

```bash
npm test
npm run test:cov
```

## Detener la base de datos

```bash
docker compose -f docker-compose-dev.yml down
```

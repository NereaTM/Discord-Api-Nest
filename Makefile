# DESARROLLO
db:
	docker compose -f docker-compose-dev.yml up -d

db-stop:
	docker compose -f docker-compose-dev.yml down

dev:
	npm run start:dev

# PRODUCCIÓN http://localhost:3000/api/docs
prod:
	docker compose up -d

prod-stop:
	docker compose down

# UTILS
logs:
	docker compose -f docker-compose-dev.yml logs -f

test:
	npm run test -- --verbose

cifrado:
	docker exec -it discord_db_dev psql -U discord_user -d discord_db -c "SELECT id, content FROM messages;"
 
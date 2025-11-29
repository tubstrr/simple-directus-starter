# ==================== #
# Project Variables
# ==================== #
DOCKER_FILEPATH = ./etc/docker
DOCKER_YAML_FILEPATH = ${DOCKER_FILEPATH}/docker-compose.yaml

DB_DUMP_FILE = database_dump.sql
DB_DUMP_FILEPATH = ./etc/data/${DB_DUMP_FILE}


# ==================== #
# Reuseable makefile
# ==================== #

# General Docker Commands
up:
	docker compose -f ${DOCKER_YAML_FILEPATH} up 

build:
	docker compose -f ${DOCKER_YAML_FILEPATH} build --no-cache


# Build single services
build-database:
	docker compose -f ${DOCKER_YAML_FILEPATH} build database --no-cache

build-cache:
	docker compose -f ${DOCKER_YAML_FILEPATH} build cache --no-cache

build-directus:
	docker compose -f ${DOCKER_YAML_FILEPATH} build directus --no-cache

build-nuxt:
	docker compose -f ${DOCKER_YAML_FILEPATH} build nuxt --no-cache


# Database backup/dump commands

dump:
	docker compose -f ${DOCKER_YAML_FILEPATH} exec -T database pg_dump -U $(shell grep DB_USER ${DOCKER_FILEPATH}/.env | cut -d '=' -f2) $(shell grep DB_DATABASE ${DOCKER_FILEPATH}/.env | cut -d '=' -f2) > ${DB_DUMP_FILEPATH}
	@echo "Database dumped to $(DB_DUMP_FILE)"

# Restore database from the dump file
restore:
	docker compose -f ${DOCKER_YAML_FILEPATH} exec -T database psql -U $(shell grep DB_USER ${DOCKER_FILEPATH}/.env | cut -d '=' -f2) $(shell grep DB_DATABASE ${DOCKER_FILEPATH}/.env | cut -d '=' -f2) < ${DB_DUMP_FILEPATH}
	@echo "Database restored from $(DB_DUMP_FILE)"
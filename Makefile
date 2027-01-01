# Sky Genesis Enterprise website — Make wrapper for docker-compose.yml.
#
# The compose file has one service (`website`) with two profiles:
#   prod: runner image, nginx + Next.js standalone, detached
#   dev:  dev image, Next.js dev server with hot reload, foreground + watch
#
# Common commands:
#   make up          build the production image and start it detached
#   make down        stop and remove the container
#   make logs        follow the container logs
#   make dev         start the development server with Compose Watch
#   make build       build the production image only
#   make config      show the resolved Compose configuration

SHELL := /bin/bash
.DEFAULT_GOAL := help

ROOT_DIR := $(patsubst %/,%,$(dir $(abspath $(lastword $(MAKEFILE_LIST)))))
COMPOSE_FILE := $(ROOT_DIR)/docker-compose.yml
DOCKER_COMPOSE ?= docker compose
COMPOSE := $(DOCKER_COMPOSE) -f $(COMPOSE_FILE)

PNPM ?= pnpm
WEBSITE_PACKAGE := @company/website
WEBSITE_PORT ?= $(shell sed -n 's/^[[:space:]]*WEBSITE_PORT[[:space:]]*=[[:space:]]*\([^#]*\).*/\1/p' $(ROOT_DIR)/.env 2>/dev/null | tail -n 1)
WEBSITE_PORT := $(or $(WEBSITE_PORT),3000)

PROD_ENV := NODE_ENV=production WEBSITE_BUILD_TARGET=runner WEBSITE_RESTART_POLICY=unless-stopped
DEV_ENV := NODE_ENV=development WEBSITE_BUILD_TARGET=dev WEBSITE_RESTART_POLICY=no

.PHONY: help build up down restart logs ps config dev \
        docker-build docker-build-dev docker-dev docker-up docker-down \
        docker-restart docker-logs docker-ps docker-config \
        host-dev host-build typecheck test build-static clean \
        web website

# No-op aliases kept so `make website up` still works.
web website:
	@:

# ---------------------------------------------------------------------------
# Help
# ---------------------------------------------------------------------------
help: ## Show this help
	@echo "Sky Genesis Enterprise website — commands:"
	@echo ""
	@grep -hE '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'
	@echo ""
	@echo "Compose file: $(COMPOSE_FILE)"
	@echo "Service:      website"
	@echo "URL:          http://localhost:$(WEBSITE_PORT)"

# ---------------------------------------------------------------------------
# Docker Compose
# ---------------------------------------------------------------------------
build: ## Build the production image (runner target)
	$(PROD_ENV) $(COMPOSE) --profile prod build website

up: build ## Build and start the production container detached
	@echo "==> starting website on http://localhost:$(WEBSITE_PORT)"
	$(PROD_ENV) $(COMPOSE) --profile prod up -d website

down: ## Stop and remove the container (prod and dev profiles)
	$(COMPOSE) --profile prod --profile dev down --remove-orphans

restart: ## Restart the running production container
	$(COMPOSE) --profile prod restart website

logs: ## Follow the website logs
	$(COMPOSE) --profile prod --profile dev logs -f website

ps: ## Show the website container status
	$(COMPOSE) --profile prod --profile dev ps -a

config: ## Validate and print the resolved Compose configuration
	$(COMPOSE) --profile prod --profile dev config

dev: ## Start the development server with hot reload and Compose Watch
	@echo "==> starting website in development on http://localhost:$(WEBSITE_PORT)"
	$(DEV_ENV) $(COMPOSE) --profile dev up --build --watch website

# Aliases for the previous Makefile names.
docker-build: build ## Alias for build
docker-build-dev: ## Build the development image (dev target)
	$(DEV_ENV) $(COMPOSE) --profile dev build website
docker-dev: dev ## Alias for dev
docker-up: up ## Alias for up
docker-down: down ## Alias for down
docker-restart: restart ## Alias for restart
docker-logs: logs ## Alias for logs
docker-ps: ps ## Alias for ps
docker-config: config ## Alias for config

# ---------------------------------------------------------------------------
# Host toolchain (no Docker)
# ---------------------------------------------------------------------------
host-dev: ## Run the Next.js dev server on the host
	$(PNPM) --filter=$(WEBSITE_PACKAGE) run dev

host-build: ## Build the website on the host
	$(PNPM) --filter=$(WEBSITE_PACKAGE) run build

typecheck: ## Type-check the website on the host
	$(PNPM) --filter=$(WEBSITE_PACKAGE) run typecheck

test: ## Run the website tests on the host
	$(PNPM) --filter=$(WEBSITE_PACKAGE) run test

build-static: ## Build the static export on the host
	$(PNPM) --filter=$(WEBSITE_PACKAGE) run build:static

# ---------------------------------------------------------------------------
# Cleanup
# ---------------------------------------------------------------------------
clean: ## Remove local Next.js and static export artifacts
	rm -rf $(ROOT_DIR)/apps/.next $(ROOT_DIR)/apps/out
	find $(ROOT_DIR)/apps -name '*.tsbuildinfo' -not -path '*/node_modules/*' -delete

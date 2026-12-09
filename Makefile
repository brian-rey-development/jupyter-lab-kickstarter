export JUPYTERLAB_SETTINGS_DIR := $(CURDIR)/.jupyter/settings
export JUPYTERLAB_WORKSPACES_DIR := $(CURDIR)/.jupyter/workspaces

.PHONY: setup lab theme extensions test-js pair check test lint types init

setup:
	uv sync

lab:
	uv run jupyter lab

theme:
	cd theme && pnpm install && PATH="$(CURDIR)/.venv/bin:$$PATH" pnpm build
	uv sync --reinstall-package web-laboratory

extensions:
	cd extensions/markdown-marks && pnpm install && PATH="$(CURDIR)/.venv/bin:$$PATH" pnpm build
	uv sync --reinstall-package rd-markdown-marks

test-js:
	cd extensions/markdown-marks && pnpm test

pair:
	uv run jupytext --sync notebooks/*.ipynb

lint:
	uv run ruff check . && uv run ruff format --check .

types:
	uv run mypy

test:
	uv run pytest

check: lint types test

init:
	@test -n "$(NAME)" || (echo "usage: make init NAME=my-project" && exit 1)
	sh scripts/init-project.sh $(NAME)

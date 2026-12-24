.DEFAULT_GOAL := help
.PHONY: help login whoami check dry-run publish

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-14s %s\n", $$1, $$2}'

login: ## Log in to npmjs
	npm login --registry=https://registry.npmjs.org/

whoami: ## Show the npmjs user
	npm whoami --registry=https://registry.npmjs.org/

check: ## Check Sunbeam packages and docs
	pnpm check

dry-run: check ## Pack both packages and preview npm publication
	bash scripts/release.sh --dry-run

publish: check ## Publish missing versions to npmjs, Icons first
	bash scripts/release.sh --publish

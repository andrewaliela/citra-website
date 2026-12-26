.PHONY: dev build start ci check-secrets check-i18n check-copy check-mobile

dev:
	npm run dev

build:
	npm run build

start:
	npm run start

ci: check-secrets check-i18n check-copy check-mobile
	npm run check
	npm run build

check-secrets:
	node scripts/check-secrets.mjs

check-i18n:
	node scripts/check-i18n.mjs

check-copy:
	node scripts/check-copy.mjs

check-mobile:
	node --test scripts/check-mobile-scene.mjs

#!/usr/bin/env bash
# Vercel build. The platform rejects a buildCommand longer than 256 characters,
# so the full chain lives here and vercel.json only calls this script.
set -euo pipefail
cd "$(dirname "$0")/.."
# Local shells do not put node_modules/.bin on PATH. Vercel does; this keeps
# tsc, vite and tsx available in both places.
export PATH="$(pwd)/node_modules/.bin:${PATH}"

node scripts/ryze-convert.mjs
npm run sitemap:generate
python3 scripts/verify-sitemap.py
python3 scripts/verify-blog-photography.py
python3 scripts/verify-page-authority.py
node scripts/verify-image-assets.mjs
bash docs/seo/keyword-map/publish.sh
node scripts/generate-catering-design-index.mjs
python3 scripts/verify-seo-contract.py
python3 scripts/verify-keyword-locks.py
tsc -b
vite build
PRERENDER_CONCURRENCY=2 tsx scripts/prerender.ts
python3 scripts/verify-public-pages.py

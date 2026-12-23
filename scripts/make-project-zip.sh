#!/usr/bin/env bash
#
# HomeCarey — build the downloadable project archive.
# Produces public/downloads/homecarey-project.zip containing the full source
# (app + mini-services + prisma + docs + configs) without heavy/dev artifacts.
#
set -euo pipefail
cd "$(dirname "$0")/.."

OUT="public/downloads/homecarey-project.zip"
mkdir -p public/downloads
rm -f "$OUT"

zip -r -q "$OUT" \
  src \
  mini-services \
  prisma \
  scripts \
  public/images \
  public/preloader \
  public/robots.txt \
  README-INSTALL.md \
  PROMPTS.md \
  .env.example \
  package.json \
  bun.lock \
  tsconfig.json \
  next.config.ts \
  postcss.config.mjs \
  tailwind.config.ts \
  components.json \
  eslint.config.mjs \
  Caddyfile \
  -x "*/node_modules/*" \
     "*/.next/*" \
     "*.db" \
     "*.db-journal" \
     "public/downloads/*"

echo "✔ $(du -h "$OUT" | cut -f1)  → $OUT"
unzip -l "$OUT" | tail -3

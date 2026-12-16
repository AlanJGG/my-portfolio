#!/bin/sh
# Builds the draft preview with relative asset paths (for hosting under a sub-path).
set -e
PUBLIC_PREVIEW=1 npx astro build --outDir preview-dist
sed -i 's#"/assets/#"./assets/#g' preview-dist/index.html

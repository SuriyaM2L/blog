#!/usr/bin/env sh
set -eu
DOMAIN="${1:-}"
if [ -z "$DOMAIN" ]; then
  echo "Provide domain like: ./scripts/update-domain.sh https://example.com"
  exit 1
fi
sed -i "s|https://your-domain.com|$DOMAIN|g" public/assets/js/site-config.js public/robots.txt public/sitemap.xml
echo "Updated domain references to $DOMAIN"

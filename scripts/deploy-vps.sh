#!/usr/bin/env bash
# Deploy the built site to the VPS that serves me.kpleitez.dev.
#
# How production works (see /opt/website/README.md on the VPS):
#   Cloudflare -> Traefik (/opt/traefik) -> container `website` from the
#   Compose project /opt/stacks/website/compose.yaml (symlinked from
#   /opt/website/compose.yaml). The container is plain nginx serving dist/.
#
# This script:
#   1. builds the site locally (pnpm build),
#   2. copies dist/ to ~/website-releases/<tag>/ on the VPS,
#   3. builds the image personal-website:<tag> there (nginx + dist),
#   4. points the Compose file at the new tag and restarts the service,
#   5. checks the site answers; on failure it restores the previous tag.
#
# Rollback by hand: set `image:` in /opt/stacks/website/compose.yaml back to
# the previous tag (printed below) and run
#   docker compose -f /opt/website/compose.yaml up -d --wait
#
# Usage: scripts/deploy-vps.sh [ssh-host]    (default: ovhcloud-vps-1)

set -euo pipefail

HOST="${1:-ovhcloud-vps-1}"
COMPOSE_FILE="/opt/stacks/website/compose.yaml"
COMPOSE_LINK="/opt/website/compose.yaml"
NGINX_BASE="nginx:1.29.8-alpine"
DOMAIN="me.kpleitez.dev"

cd "$(git rev-parse --show-toplevel)"

if [[ -n "$(git status --porcelain)" ]]; then
	echo "Working tree has uncommitted changes; commit or stash them first." >&2
	exit 1
fi

TAG="$(date -u +%Y%m%d-%H%M)-$(git rev-parse --short HEAD)"
RELEASE_DIR="website-releases/${TAG}"

echo "==> Building site (${TAG})"
pnpm install --frozen-lockfile
pnpm build

echo "==> Uploading dist/ to ${HOST}:~/${RELEASE_DIR}"
ssh "$HOST" "mkdir -p ~/${RELEASE_DIR}/dist"
COPYFILE_DISABLE=1 tar --no-xattrs -C dist -czf - . | ssh "$HOST" "tar -xzf - -C ~/${RELEASE_DIR}/dist"

echo "==> Building image and switching the service"
ssh "$HOST" bash -s -- "$TAG" "$RELEASE_DIR" "$COMPOSE_FILE" "$COMPOSE_LINK" "$NGINX_BASE" "$DOMAIN" <<'REMOTE'
set -euo pipefail
TAG="$1"; RELEASE_DIR="$2"; COMPOSE_FILE="$3"; COMPOSE_LINK="$4"; NGINX_BASE="$5"; DOMAIN="$6"
cd ~/"$RELEASE_DIR"

cat > Dockerfile <<DOCKERFILE
FROM ${NGINX_BASE}
COPY dist/ /usr/share/nginx/html/
DOCKERFILE

docker build --quiet -t "personal-website:${TAG}" .

PREVIOUS="$(sed -n 's/^[[:space:]]*image:[[:space:]]*//p' "$COMPOSE_FILE" | head -1)"
echo "Previous image: ${PREVIOUS}"
cp "$COMPOSE_FILE" ~/"$RELEASE_DIR"/compose.yaml.before

sed -i "s#^\([[:space:]]*image:[[:space:]]*\).*#\1personal-website:${TAG}#" "$COMPOSE_FILE"

rollback() {
	echo "!! Deploy failed; restoring ${PREVIOUS}" >&2
	cp ~/"$RELEASE_DIR"/compose.yaml.before "$COMPOSE_FILE"
	docker compose -f "$COMPOSE_LINK" up -d --wait
	exit 1
}

docker compose -f "$COMPOSE_LINK" up -d --wait || rollback

for path in / /es/ /robots.txt /sitemap.xml; do
	curl -fsS -o /dev/null "http://127.0.0.1:18080${path}" || rollback
done
curl -fsS -o /dev/null --resolve "${DOMAIN}:443:127.0.0.1" "https://${DOMAIN}/" || rollback

echo "Now serving personal-website:${TAG} (previous: ${PREVIOUS})"
REMOTE

echo "==> Checking https://${DOMAIN}/ from here"
curl -fsS -o /dev/null -w "%{http_code} https://${DOMAIN}/\n" "https://${DOMAIN}/"
curl -fsS -o /dev/null -w "%{http_code} https://${DOMAIN}/es/\n" "https://${DOMAIN}/es/"
echo "Done. If Cloudflare still shows the old page, purge its cache for ${DOMAIN}."

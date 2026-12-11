#!/usr/bin/env bash
# One-time setup of denisnesterov.com on the vzakone droplet. Run as:
#   sudo bash ~/denisnesterov-setup/setup-server.sh
# Touches only denisnesterov.com files; vzakone.com configs are not modified.
set -euo pipefail

DOMAIN=denisnesterov.com
WEBROOT=/var/www/$DOMAIN
SRC=$(dirname "$(readlink -f "$0")")
OWNER=${SUDO_USER:-owner}

echo "1/5  Web root $WEBROOT (owned by $OWNER, so deploys need no sudo)"
mkdir -p "$WEBROOT"
chown "$OWNER:$OWNER" "$WEBROOT"

echo "2/5  Temporary HTTP config for the certificate check"
cp "$SRC/nginx/$DOMAIN.bootstrap.conf" /etc/nginx/sites-available/$DOMAIN
ln -sf /etc/nginx/sites-available/$DOMAIN /etc/nginx/sites-enabled/$DOMAIN
nginx -t
systemctl reload nginx

echo "3/5  Let's Encrypt certificate for $DOMAIN and www.$DOMAIN"
certbot certonly --webroot -w "$WEBROOT" -d "$DOMAIN" -d "www.$DOMAIN" \
  --non-interactive --agree-tos --keep-until-expiring \
  --deploy-hook "systemctl reload nginx"

echo "4/5  Final HTTPS config"
cp "$SRC/nginx/$DOMAIN.conf" /etc/nginx/sites-available/$DOMAIN
nginx -t

echo "5/5  Reload nginx"
systemctl reload nginx
echo "Done: https://$DOMAIN"

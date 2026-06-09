#!/usr/bin/env bash
# One-time Oracle Cloud VPS setup for Trust (Ubuntu 22.04/24.04 ARM or x86).
# Run as root: bash setup-server.sh
set -euo pipefail

APP_USER="${APP_USER:-trust}"
APP_DIR="${APP_DIR:-/var/www/trust}"
NODE_MAJOR="${NODE_MAJOR:-20}"

echo "==> Updating system packages..."
apt-get update
apt-get upgrade -y

echo "==> Installing Node.js ${NODE_MAJOR}, nginx, certbot, git..."
apt-get install -y curl git nginx certbot python3-certbot-nginx ufw

curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
apt-get install -y nodejs

echo "==> Creating app user and directories..."
id -u "$APP_USER" &>/dev/null || useradd -m -s /bin/bash "$APP_USER"
mkdir -p "$APP_DIR/data"
chown -R "$APP_USER:$APP_USER" "$(dirname "$APP_DIR")"

echo "==> Configuring firewall..."
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

echo "==> Installing systemd service..."
cp "$APP_DIR/deploy/oracle/trust.service" /etc/systemd/system/trust.service 2>/dev/null || \
  echo "Note: copy deploy/oracle/trust.service after cloning the repo."

echo "==> Setup complete. Next steps:"
echo "  1. Clone repo to $APP_DIR as user $APP_USER"
echo "  2. Create $APP_DIR/.env (see docs/ORACLE-VPS.md)"
echo "  3. Run: sudo bash $APP_DIR/deploy/oracle/deploy.sh"
echo "  4. Configure nginx + SSL (see docs/ORACLE-VPS.md)"

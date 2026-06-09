#!/usr/bin/env bash
# Deploy or update Trust on the VPS. Run from the app directory.
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/trust}"
cd "$APP_DIR"

if [[ ! -f .env ]]; then
  echo "ERROR: Missing .env in $APP_DIR"
  echo "Copy deploy/oracle/.env.production.example to .env and edit it."
  exit 1
fi

echo "==> Pulling latest code..."
git pull origin main

echo "==> Installing dependencies..."
npm ci

echo "==> Building..."
set -a
source .env
set +a
export NODE_ENV=production
npm run build:vps

echo "==> Restarting service..."
if systemctl is-enabled trust &>/dev/null; then
  sudo systemctl restart trust
  sudo systemctl status trust --no-pager
else
  echo "Service not installed yet. Run:"
  echo "  sudo cp deploy/oracle/trust.service /etc/systemd/system/"
  echo "  sudo systemctl daemon-reload && sudo systemctl enable --now trust"
fi

echo "==> Deploy complete."

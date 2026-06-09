# Host Trust on Oracle Cloud Free VPS

Run Trust on Oracle’s **Always Free** tier — $0/month, no Netlify credits needed.

| What | Cost |
|------|------|
| Oracle VM (ARM, up to 4 CPU / 24 GB RAM) | Free forever |
| Turso database (optional) | Free tier |
| Local SQLite on the VPS | Free |
| SSL (Let’s Encrypt) | Free |

---

## Overview

```
Internet → Nginx (443) → Next.js (port 3000) → SQLite or Turso
```

You need:

1. An Oracle Cloud account
2. A free VM (Ubuntu)
3. A domain name (optional but recommended for HTTPS)

---

## Part 1 — Create the Oracle VM

### 1. Sign up

1. Go to [cloud.oracle.com](https://cloud.oracle.com) and create an account.
2. Pick a **home region** (cannot be changed later). Any region with **Ampere A1** availability works.

### 2. Create a compute instance

1. **Compute → Instances → Create instance**
2. **Name:** `trust-web`
3. **Image:** Ubuntu 24.04 (or 22.04)
4. **Shape:** `VM.Standard.A1.Flex` (Ampere — Always Free)
   - **OCPUs:** 1 (you can use up to 4 total across free VMs)
   - **Memory:** 6 GB (enough for Next.js)
5. **Networking:** use the default VCN; assign a **public IPv4 address**
6. **SSH keys:** paste your public key (generate on Windows with `ssh-keygen -t ed25519`)
7. Click **Create**

### 3. Open firewall ports

Oracle has **two** firewalls. You must open both.

**A) Security list (VCN)**

1. **Networking → Virtual cloud networks →** your VCN → **Security lists**
2. Add **Ingress** rules:

| Source | Protocol | Port |
|--------|----------|------|
| `0.0.0.0/0` | TCP | 22 |
| `0.0.0.0/0` | TCP | 80 |
| `0.0.0.0/0` | TCP | 443 |

**B) Instance firewall (Ubuntu)**

The setup script configures `ufw` for you. If you skip it, run on the server:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### 4. Connect via SSH

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@YOUR_PUBLIC_IP
```

(Default user is often `ubuntu` on Ubuntu images.)

---

## Part 2 — Prepare the server

### Option A — Run the setup script (recommended)

On the server as root:

```bash
sudo apt-get update && sudo apt-get install -y git
sudo git clone https://github.com/trustcompanyil/trustwebdemo.git /var/www/trust
cd /var/www/trust
sudo bash deploy/oracle/setup-server.sh
```

### Option B — Manual install

```bash
sudo apt-get update && sudo apt-get upgrade -y
sudo apt-get install -y curl git nginx certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo bash -
sudo apt-get install -y nodejs
sudo useradd -m trust || true
sudo mkdir -p /var/www/trust/data
sudo chown -R trust:trust /var/www
```

---

## Part 3 — Configure the app

### 1. Clone as the app user

```bash
sudo -u trust -H bash
cd /var/www
git clone https://github.com/trustcompanyil/trustwebdemo.git trust
cd trust
```

### 2. Create `.env`

```bash
cp deploy/oracle/.env.production.example .env
nano .env
```

**Minimum required:**

```env
NODE_ENV=production
PORT=3000
NEXTAUTH_SECRET=paste-output-of-openssl-rand-base64-32
NEXTAUTH_URL=https://your-domain.com
DATABASE_URL="file:/var/www/trust/data/trust.db"
```

Generate a secret:

```bash
openssl rand -base64 32
```

**Using your existing Turso DB instead of SQLite:**

```env
TURSO_DATABASE_URL="libsql://your-db.turso.io"
TURSO_AUTH_TOKEN="your-token"
# Remove or comment out DATABASE_URL
```

### 3. First deploy

```bash
npm ci
npm run build:vps
```

### 4. Install systemd service

Exit back to a user with sudo, then:

```bash
sudo cp /var/www/trust/deploy/oracle/trust.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now trust
sudo systemctl status trust
```

Check the app locally on the server:

```bash
curl http://127.0.0.1:3000/api/health
```

---

## Part 4 — Nginx and HTTPS

### With a domain name

1. Point your domain’s **A record** to the VM’s public IP.
2. Edit the nginx config — replace `YOUR_DOMAIN`:

```bash
sudo cp /var/www/trust/deploy/oracle/nginx-trust.conf /etc/nginx/sites-available/trust
sudo sed -i 's/YOUR_DOMAIN/trust.yourdomain.com/' /etc/nginx/sites-available/trust
sudo ln -sf /etc/nginx/sites-available/trust /etc/nginx/sites-enabled/trust
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

3. Get a free SSL certificate:

```bash
sudo certbot --nginx -d trust.yourdomain.com
```

4. Update `.env`:

```env
NEXTAUTH_URL=https://trust.yourdomain.com
```

5. Restart the app:

```bash
sudo systemctl restart trust
```

### Without a domain (IP only)

You can use `http://YOUR_PUBLIC_IP` for testing, but:

- Browsers won’t get HTTPS on a bare IP from Let’s Encrypt
- `NEXTAUTH_URL` should be `http://YOUR_PUBLIC_IP`

For production, a domain is strongly recommended.

---

## Part 5 — Updates

After pushing changes to GitHub, on the server:

```bash
cd /var/www/trust
sudo -u trust bash deploy/oracle/deploy.sh
```

Or manually:

```bash
git pull
npm ci
npm run build:vps
sudo systemctl restart trust
```

---

## Database options

| Option | Pros | Cons |
|--------|------|------|
| **SQLite on VPS** (`file:/var/www/trust/data/trust.db`) | Fully free, no external service | Back up the file yourself |
| **Turso** (cloud) | Same DB as before, works from anywhere | Depends on Turso free tier |

### Back up SQLite

```bash
sudo cp /var/www/trust/data/trust.db ~/trust-backup-$(date +%F).db
```

---

## Troubleshooting

### Cannot SSH

- Check the VCN security list allows port 22
- Confirm the instance has a public IP
- Use the correct SSH key

### Site not loading

```bash
sudo systemctl status trust
sudo journalctl -u trust -n 50
curl http://127.0.0.1:3000/api/health
```

### Auth / login fails

- `NEXTAUTH_URL` must exactly match the URL users visit (including `https://`)
- `NEXTAUTH_SECRET` must be set and unchanged between restarts

### Build runs out of memory

Use a swap file on the free VM:

```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

### Oracle “out of capacity” for Ampere

Try another availability domain or region, or retry later. This is a common Oracle free-tier limitation.

---

## Quick reference

| Item | Value |
|------|-------|
| App directory | `/var/www/trust` |
| App user | `trust` |
| App port | `3000` (internal) |
| Public ports | `80`, `443` (nginx) |
| Health check | `/api/health` |
| Build command | `npm run build:vps` |
| Start command | `npm run start` (via systemd) |

---

## Demo login (if `SEED_DEMO_DATA=true`)

- Email: `yuli@trust.app` / Password: `demo1234`
- Admin: `trsutadmin` / `admin`

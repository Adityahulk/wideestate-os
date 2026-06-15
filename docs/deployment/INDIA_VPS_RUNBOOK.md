# India VPS Production Runbook

This is the recommended first production deployment path for selling and hosting OpenConstructionERP for Indian real estate companies, builders, and project-control teams.

It runs one unified application container on port `8080`, PostgreSQL 16, persistent app data, and optional Qdrant/MinIO profiles. Put Caddy, Nginx, Traefik, or your cloud load balancer in front for HTTPS.

## 1. Server Baseline

Recommended first VPS size:

- 4 vCPU / 16 GB RAM / 160 GB SSD for demos and small teams
- 8 vCPU / 32 GB RAM / 320 GB SSD for production pilots with BIM/CAD uploads
- Ubuntu 24.04 LTS
- Ports open: `22`, `80`, `443`

Install Docker:

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg git ufw
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker "$USER"
newgrp docker
docker version
docker compose version
```

## 2. Configure The App

```bash
git clone https://github.com/datadrivenconstruction/OpenConstructionERP.git
cd OpenConstructionERP
cp deploy/docker/.env.india-prod.example .env
```

Generate secrets:

```bash
sed -i "s|CHANGE_ME_generate_with_openssl_rand_base64_32|$(openssl rand -base64 32)|" .env
sed -i "s|CHANGE_ME_generate_with_openssl_rand_hex_32|$(openssl rand -hex 32)|" .env
```

Edit these values:

```bash
nano .env
```

Minimum production values:

- `ALLOWED_ORIGINS=https://your-domain.com`
- `OE_REGISTRATION_MODE=closed`
- `SEED_DEMO=false`
- `DEFAULT_COUNTRY_CODE=IN`
- `DEFAULT_CURRENCY=INR`
- `DEFAULT_LOCALE=en-IN`

Start:

```bash
docker compose -f docker-compose.india-prod.yml --env-file .env up -d --build
docker compose -f docker-compose.india-prod.yml ps
curl -fsS http://localhost:8080/api/health
```

Optional AI vector search:

```bash
docker compose -f docker-compose.india-prod.yml --env-file .env --profile ai up -d
```

Then set:

```env
VECTOR_BACKEND=qdrant
QDRANT_URL=http://qdrant:6333
```

Optional local S3-compatible storage:

```bash
docker compose -f docker-compose.india-prod.yml --env-file .env --profile storage up -d
```

Then set:

```env
S3_ENDPOINT=http://minio:9000
S3_ACCESS_KEY=openconstructionerp
S3_SECRET_KEY=<your-minio-secret>
S3_BUCKET=openconstructionerp
```

## 3. HTTPS Reverse Proxy

### Caddy

`/etc/caddy/Caddyfile`:

```caddy
erp.example.com {
  encode gzip zstd
  request_body {
    max_size 100MB
  }
  reverse_proxy 127.0.0.1:8080
}
```

```bash
sudo apt-get install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt-get update
sudo apt-get install -y caddy
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

### Nginx

Critical settings:

- Upload limit at least `100M`
- WebSocket upgrade headers
- `.mjs` served as JavaScript for PDF.js workers

```nginx
server {
  listen 80;
  server_name erp.example.com;
  client_max_body_size 100M;

  types {
    application/javascript mjs;
  }

  location /api/v1/notifications/ws {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_read_timeout 3600s;
  }

  location /api/v1/collaboration_locks/presence {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_read_timeout 3600s;
  }

  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
```

Add TLS with Certbot or your standard load balancer certificate flow.

## 4. Backups And Restore

Create a backup:

```bash
mkdir -p backups
docker compose -f docker-compose.india-prod.yml exec -T postgres \
  pg_dump -U "${POSTGRES_USER:-oe}" "${POSTGRES_DB:-openconstructionerp}" \
  > "backups/oce-$(date +%F-%H%M).sql"
```

Back up Docker volumes:

```bash
docker run --rm \
  -v openconstructionerp_app_data:/data:ro \
  -v "$PWD/backups:/backup" \
  alpine tar czf "/backup/app-data-$(date +%F-%H%M).tgz" -C /data .
```

Restore database:

```bash
docker compose -f docker-compose.india-prod.yml down
docker compose -f docker-compose.india-prod.yml up -d postgres
cat backups/oce-YYYY-MM-DD-HHMM.sql | docker compose -f docker-compose.india-prod.yml exec -T postgres \
  psql -U "${POSTGRES_USER:-oe}" "${POSTGRES_DB:-openconstructionerp}"
docker compose -f docker-compose.india-prod.yml up -d
```

Schedule daily backups with cron and sync the `backups/` folder to another server or object storage.

## 5. Cloud Notes

DigitalOcean:

- Use a basic or premium Droplet with Ubuntu 24.04.
- Attach a volume if CAD/BIM uploads will grow quickly.
- Use DigitalOcean Spaces for `S3_*` in production if you do not want MinIO on the same VM.

AWS Lightsail / EC2:

- Lightsail is fine for demos and pilots.
- EC2 with RDS PostgreSQL is better for production once multiple clients are live.
- Use S3 for object storage and point `S3_ENDPOINT`/credentials accordingly.

Azure VM:

- Use an Ubuntu VM plus managed PostgreSQL Flexible Server for higher reliability.
- Put Azure Blob/S3-compatible storage behind the storage settings if available in your environment.

Generic VPS:

- Keep Docker and OS patched.
- Restrict SSH with keys only.
- Keep Postgres internal to Docker unless you intentionally use a managed database.
- Monitor disk usage; BIM, PDFs, DWG and vector indexes can grow quickly.

## 6. Production Checklist

- `JWT_SECRET` is unique and at least 32 random bytes.
- `POSTGRES_PASSWORD` is unique.
- `ALLOWED_ORIGINS` is the final HTTPS domain.
- `OE_REGISTRATION_MODE=closed` unless self-signup is intentional.
- Demo passwords are not enabled on public production systems.
- `/api/health` is healthy after deploy.
- File upload, PDF viewing, WebSockets, login, dashboard, BOQ, and project pages work through HTTPS.
- Backups are automated and restore has been tested once.

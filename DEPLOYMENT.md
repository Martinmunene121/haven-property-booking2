# Haven Luxury Stay - Docker & Deployment Guide

This guide walks you through building, running, and deploying the Haven Web Application using Docker and modern cloud platforms.

---

## 1. Quick Start with Docker (Local)

### Prerequisites
- [Docker](https://docs.docker.com/get-docker/) installed and running.
- (Optional) [Docker Compose](https://docs.docker.com/compose/).

### Option A: Using Docker Compose (Recommended)
Run the entire application with a single command:
```bash
# Build image and run container in detached mode
docker compose up -d --build

# Check running status
docker compose ps

# View live container logs
docker compose logs -f

# Stop and remove container
docker compose down
```
Access the application in your browser at: **`http://localhost:3000`**

---

### Option B: Using Standard Docker CLI
```bash
# 1. Build the Docker image
docker build -t haven-property-app:latest .

# 2. Run the container mapping host port 3000 to container port 80
docker run -d \
  --name haven-app \
  -p 3000:80 \
  --restart unless-stopped \
  haven-property-app:latest

# 3. View logs
docker logs -f haven-app

# 4. Stop the container
docker stop haven-app && docker rm haven-app
```

---

## 2. Cloud Deployment Strategies

### Strategy 1: Google Cloud Run (Serverless Container - Recommended)
Google Cloud Run automatically scales containers from zero to handle any traffic volume with built-in SSL.

```bash
# 1. Authenticate with Google Cloud
gcloud auth login
gcloud config set project YOUR_GCP_PROJECT_ID

# 2. Build and push image to Google Artifact Registry
gcloud builds submit --tag gcr.io/YOUR_GCP_PROJECT_ID/haven-property-app

# 3. Deploy to Cloud Run
gcloud run deploy haven-property-app \
  --image gcr.io/YOUR_GCP_PROJECT_ID/haven-property-app \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 80
```

---

### Strategy 2: Deploy to any Linux VPS / Droplet (DigitalOcean / Linode / AWS EC2 / Hetzner)

1. **Push your Docker image to Docker Hub:**
```bash
# Tag and push image
docker tag haven-property-app:latest yourusername/haven-property-app:latest
docker push yourusername/haven-property-app:latest
```

2. **SSH into your server and run:**
```bash
# Pull and start container on your server
docker pull yourusername/haven-property-app:latest

docker run -d \
  --name haven-app \
  -p 80:80 \
  -p 443:443 \
  --restart always \
  yourusername/haven-property-app:latest
```

3. **Optional: SSL with Certbot / Reverse Proxy (Caddy or Traefik):**
If using Caddy as a front proxy for automated HTTPS:
```Caddyfile
yourdomain.com {
    reverse_proxy localhost:3000
}
```

---

### Strategy 3: Render / Railway / Fly.io (Zero-Config PaaS)

#### Deploying on Render:
1. Push your repository to GitHub / GitLab.
2. Go to [Render Dashboard](https://dashboard.render.com/) -> **New** -> **Web Service**.
3. Connect your repository.
4. Select **Docker** as the Runtime environment.
5. Click **Create Web Service**. Render builds the `Dockerfile` and gives you a free HTTPS URL.

#### Deploying on Fly.io:
```bash
# 1. Install flyctl and login
flyctl auth login

# 2. Launch application (reads Dockerfile automatically)
flyctl launch

# 3. Deploy
flyctl deploy
```

---

## 3. Architecture & Image Highlights

- **Multi-Stage Build**:
  - `Stage 1 (Builder)`: Node 20 Alpine compiles TypeScript & Vite bundles with Tailwind CSS.
  - `Stage 2 (Runner)`: Alpine Nginx serves static assets (~25MB total image size).
- **SPA Fallback Routing**: Custom `nginx.conf` redirects all dynamic paths (`/`, `/stays`, `/checkout`) to `index.html`.
- **Gzip Compression**: Pre-configured MIME types compression for ultra-fast payload delivery.
- **Cache Invalidation**: Long-term 1-year immutable caching for hashed chunks in `/assets/`.
- **Security Headers**: Includes `X-Frame-Options`, `X-Content-Type-Options`, and `X-XSS-Protection`.

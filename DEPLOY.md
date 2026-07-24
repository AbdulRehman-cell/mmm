# Deploy Guide — MMM App on Render

Deploy this app in under 5 minutes using Render's Docker-based web service.

## Prerequisites

- A [Render](https://render.com) account (free to sign up)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) free cluster (or any hosted MongoDB) — Render doesn't offer managed MongoDB
- This repo pushed to GitHub/GitLab

## Step 1: Get your MongoDB connection string

1. Create a free cluster at MongoDB Atlas.
2. Create a database user and allow network access from `0.0.0.0/0` (or Render's IPs).
3. Copy the connection string, e.g.:
   ```
   mongodb+srv://user:password@cluster0.mongodb.net/mmm?retryWrites=true&w=majority
   ```

## Step 2: Deploy via Render Blueprint (fastest path)

```bash
# 1. Push your code (if not already)
git add . && git commit -m "Add Render deployment config" && git push origin main

# 2. Go to Render and create a new Blueprint deployment
#    https://dashboard.render.com/blueprints
#    -> Connect your repo -> Render auto-detects render.yaml

# 3. Set required env vars in the Render dashboard when prompted:
#    MONGO_URI=<your Atlas connection string>
#    CLIENT_ORIGIN=https://<your-service-name>.onrender.com
```

That's it — Render builds the Dockerfile, runs healthchecks on `/healthz`, and deploys.

## Step 2 (Alternative): Manual Web Service setup

If you prefer not to use the Blueprint:

1. Dashboard → **New** → **Web Service**
2. Connect your repository
3. Runtime: **Docker**
4. Leave Dockerfile path as `./Dockerfile`
5. Add environment variables:
   - `MONGO_URI`
   - `CLIENT_ORIGIN`
   - `NODE_ENV=production`
6. Set **Health Check Path** to `/healthz`
7. Click **Create Web Service**

## Step 3: Enable auto-deploy from GitHub Actions (optional)

1. In Render, go to your service → **Settings** → **Deploy Hook** → copy the URL.
2. In GitHub repo → **Settings** → **Secrets and variables** → **Actions** → add:
   - `RENDER_DEPLOY_HOOK_URL` = the copied URL
3. Every push to `main` now runs tests, builds Docker image, and triggers a Render deploy automatically.

## Local testing before deploy

```bash
# 1. Copy env file and fill in values
cp .env.example .env

# 2. Build and run with docker-compose (includes local Mongo)
docker compose up --build

# 3. Visit the app
curl http://localhost:10000/healthz
```

## Troubleshooting

- **Build fails on client**: ensure `client/package.json` has a `build` script outputting to `client/dist`.
- **Healthcheck failing**: confirm your `server/index.js` exposes a `GET /healthz` route returning `200`.
- **CORS errors**: make sure `CLIENT_ORIGIN` exactly matches your deployed frontend URL (no trailing slash).
- **DB connection timeout**: check MongoDB Atlas network access allows Render's outbound IPs (or `0.0.0.0/0` for simplicity).
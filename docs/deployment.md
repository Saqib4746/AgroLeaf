# AgroLeaf AI — Vercel Deployment Architecture Guide

## 1. Deployment Model: Dual Architecture

AgroLeaf AI supports two production architectures:

### Preferred Architecture: Client-Side WebAssembly (ONNX Runtime Web)
- **Runtime**: WebAssembly (WASM) / WebGL execution directly inside the user's browser.
- **Model Asset**: Static self-contained ONNX model (`/model/agroleaf_mobilenetv2.onnx`, 8.7 MB) served with gzip/brotli compression and long-term cache headers.
- **Latency**: 40–120 ms inference per image with zero server roundtrips.
- **Hosting**: 100% static hosting on Vercel CDN.
- **Reliability**: No cold starts, zero API compute limits, zero server billing, and offline functionality once cached by browser Service Worker.

### Alternative Architecture: Python FastAPI Server / Serverless API
- **Runtime**: FastAPI backend located in `backend/app/main.py`.
- **Endpoints**:
  - `GET /health`
  - `GET /api/classes`
  - `POST /api/predict`
  - `GET /api/conditions`
  - `GET /api/conditions/{id}`
  - `GET /api/history`
  - `POST /api/history`
- **Execution**: Runs on external container (e.g., Railway, Render, Docker) or local environment, connected to the Vercel frontend via HTTPS environment variable `VITE_API_BASE_URL`.

## 2. Vercel Configuration (`vercel.json`)
The Vercel deployment uses `vercel.json` with SPA routing rewrites:
```json
{
  "buildCommand": "cd frontend && npm install && npm run build",
  "outputDirectory": "frontend/dist",
  "routes": [
    {
      "src": "/model/(.*)",
      "headers": { "cache-control": "public, max-age=31536000, immutable" },
      "dest": "/model/$1"
    },
    {
      "handle": "filesystem"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

## 3. Step-by-Step Vercel Deployment Instructions
1. Push repository to GitHub/GitLab.
2. In Vercel Dashboard, select **New Project** and import the repository.
3. Configure settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend` (or leave at root with `vercel.json`)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
5. Once deployed, open the public URL to verify real model loading, leaf uploading, and inference execution.

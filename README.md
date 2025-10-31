# Restro_backend

Quick notes to run and integrate with the frontend.

1. Create `.env` (don't commit it). Example shown in `.env.example`.

2. Install and start:

```powershell
cd Restro_backend
npm install
$env:MONGO_URI = 'mongodb://localhost:27017/restro'
npm start
```

3. CORS
- The server reads `ALLOWED_ORIGINS` (comma-separated) from environment. If empty, it will allow all origins (dev-friendly). For production, set `ALLOWED_ORIGINS=https://example.com`.

4. The API is served at `/api/*` (default port 5000).

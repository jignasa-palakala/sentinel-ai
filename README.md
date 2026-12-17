# SENTINEL AI

Unified Digital Threat Intelligence & Autonomous Cyber Defense Platform.

## Run locally

The backend requires PostgreSQL. The root `.env` configures it at
`127.0.0.1:5433`; this matches the PostgreSQL service in `docker-compose.yml`.

1. Start Docker Desktop and wait for its engine to become ready.
2. From the repository root, start the database:

   ```powershell
   docker compose up -d db
   docker compose ps
   ```

   Wait until the `db` service reports `healthy`.
3. Start the backend in a second terminal:

   ```powershell
   cd backend
   ..\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
   ```
4. Start the frontend in another terminal:

   ```powershell
   cd frontend
   npm run dev
   ```

The frontend is available at `http://127.0.0.1:5173`.

If Docker Desktop is unavailable, install/configure PostgreSQL with the
database, user and credentials from the root `.env`, listening on port `5433`.
The separate Windows PostgreSQL service on port `5432` is not automatically
compatible with this project's development database settings.

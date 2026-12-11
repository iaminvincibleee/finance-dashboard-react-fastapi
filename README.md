# Finance Portfolio Dashboard

A full-stack demo with a React/Vite frontend and FastAPI backend. It presents a synthetic portfolio summary, account balances, and allocation breakdown; it has no brokerage integration, transactions, authentication, or access to real financial accounts.

## Run locally

```bash
# Terminal 1: API
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Terminal 2: frontend
cd frontend
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`). FastAPI docs are at `http://localhost:8000/docs`. Set `VITE_API_URL` to point the frontend at another API URL if needed.

## Docker Compose

```bash
docker compose up --build
```

Frontend at `http://localhost:8080`; API health check at `http://localhost:8000/api/health`. Docker Compose uses local mock data only. GitHub Actions runs backend tests and the frontend production build on pushes and pull requests and on alternate days through 10 Dec 2027; scheduled runs do not generate commits or PRs.

## Project structure

- `backend/app/`: API routes and typed response models.
- `backend/tests/`: API tests.
- `frontend/src/`: dashboard components and styles.
- `docker-compose.yml`, `frontend/Dockerfile`, `backend/Dockerfile`: local container setup.

## Disclosure and limitations

AI-assisted portfolio demo using synthetic data. Not financial advice, not a financial product, and not connected to real accounts. Values and return figures are fictional. No credentials or personal data are needed.

# Discovery Studio by ALAIDE LLC

**Intelligence crafted for you.**

Discovery Studio is an internal consultation and process discovery tool built for ALAIDE LLC — a consulting and automation firm. It guides consultants through structured client discovery sessions, capturing company profiles, departments, business processes (with step-by-step detail), pain points, and tech stack information.

Upon completion it generates:
1. A professionally formatted, client-readable PDF discovery report
2. Interactive process flowcharts for each captured process

## Prerequisites

- **Node.js 18+** (for the frontend)
- **Python 3.11+** (for the backend)
- **pip** (Python package manager)

## Backend Setup

```bash
cd backend
python -m venv venv

# Activate virtual environment
# macOS/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. Health check: `http://localhost:8000/health`

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app will be available at `http://localhost:3000`.

## Environment Variables

### Frontend (`frontend/.env`)

| Variable             | Description                    | Default                  |
|----------------------|--------------------------------|--------------------------|
| `VITE_API_BASE_URL`  | Backend API URL                | `http://localhost:8000`  |

### Backend (`backend/.env`)

| Variable        | Description                          | Default                       |
|-----------------|--------------------------------------|-------------------------------|
| `DATABASE_URL`  | SQLite database connection string    | `sqlite:///./discovery.db`    |
| `FRONTEND_URL`  | Frontend URL for CORS configuration  | `http://localhost:3000`       |

## Deploying Frontend to Vercel

1. Connect your GitHub repository to Vercel
2. Set the **Root Directory** to `/frontend`
3. Add environment variable: `VITE_API_BASE_URL` pointing to your Render backend URL (e.g., `https://alaide-discovery-api.onrender.com`)
4. Vercel auto-detects the Vite framework; `vercel.json` handles SPA routing
5. Deploy

## Deploying Backend to Render

1. Connect your GitHub repository to Render
2. Set the **Root Directory** to `/backend`
3. `render.yaml` is auto-detected and configures the service
4. Add the `FRONTEND_URL` environment variable pointing to your Vercel frontend URL (e.g., `https://discovery-studio.vercel.app`)
5. The SQLite disk mount persists the database between deploys

## Local Full-Stack Run Checklist

- [ ] Python 3.11+ installed
- [ ] Node.js 18+ installed
- [ ] Backend virtual environment created and activated
- [ ] Backend dependencies installed (`pip install -r requirements.txt`)
- [ ] Backend `.env` file created from `.env.example`
- [ ] Backend server running (`uvicorn app.main:app --reload --port 8000`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Frontend `.env` file created from `.env.example`
- [ ] Frontend dev server running (`npm run dev`)
- [ ] Open `http://localhost:3000` in your browser

## Tech Stack

**Frontend:** React 18, Vite, TailwindCSS, Zustand, React Hook Form, React Flow, dnd-kit, html-to-image, Axios, React Query, React Router v6, dagre

**Backend:** Python 3.11+, FastAPI, SQLModel, SQLite, xhtml2pdf, Jinja2, Uvicorn

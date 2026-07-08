# TruthLens — AI Hallucination Detector

A production-ready SaaS web application that verifies AI-generated answers
against trusted real-world sources, giving you a transparent trust score,
claim-by-claim breakdown, and exportable evidence reports.

---

## ✨ Features

- **Landing Page** — Hero, Features, Pricing, FAQ, Contact, dark/light mode, fully responsive
- **Auth** — JWT-based Register / Login / Logout
- **Ask AI** — Ask a question, Gemini 2.5 Flash generates an answer, and every
  factual claim is extracted and independently verified
- **Fact Verification Pipeline**
  - Wikipedia API
  - Wikidata API
  - Crossref API (academic sources)
  - News API (live news)
  - DuckDuckGo Search (general web)
- **Results Dashboard** — AI answer (Markdown), confidence gauge, claim
  distribution pie chart, expandable evidence cards with source links
- **Export** — Download PDF report or JSON export for any verification
- **History** — Search, expand, delete past verifications
- **Analytics** — Total questions, verified/hallucinated %, average
  confidence, 14-day usage trend
- **Profile** — Update name, change password, delete account
- **Settings** — Dark mode, language, notification toggle

---

## 🏗️ Tech Stack

| Layer          | Technology                                              |
|----------------|----------------------------------------------------------|
| Frontend       | React 19, Vite, Material UI, React Router, Axios, Framer Motion, Recharts, React Markdown |
| Backend        | FastAPI, Pydantic, Uvicorn                               |
| Database       | MongoDB Atlas (via Motor async driver)                   |
| AI             | Gemini 2.5 Flash                                          |
| Fact Sources   | Wikipedia, Wikidata, Crossref, News API, DuckDuckGo       |
| Auth           | JWT (python-jose + passlib/bcrypt)                        |
| Deployment     | Docker, Docker Compose, Render (backend), Vercel (frontend) |

---

## 📁 Project Structure

```
hallucination-detector/
├── backend/
│   ├── routers/            # auth, verify, history, analytics, profile
│   ├── models/              # MongoDB document models (User, History)
│   ├── schemas/              # Pydantic request/response schemas
│   ├── services/              # Gemini, fact-check, verification, PDF, security
│   ├── database/               # MongoDB connection manager
│   ├── config.py
│   ├── main.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/        # Shared + landing components
│   │   ├── pages/               # Landing, Auth, Dashboard pages
│   │   ├── context/               # Theme + Auth context
│   │   ├── services/                # Axios API clients
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .env.example
├── docker-compose.yml
└── README.md
```

---

## 🚀 Local Development Setup

### 1. Prerequisites
- Node.js 20+
- Python 3.11+
- A MongoDB Atlas cluster (or local MongoDB)
- A Gemini API key ([Google AI Studio](https://aistudio.google.com/apikey))
- (Optional) A NewsAPI.org API key for the News source

### 2. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate    # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# Edit .env and fill in: MONGODB_URI, JWT_SECRET_KEY, GEMINI_API_KEY, NEWS_API_KEY

uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be running at `http://localhost:8000`.
Interactive API docs: `http://localhost:8000/docs`

### 3. Frontend Setup

```bash
cd frontend
npm install

cp .env.example .env
# Edit .env: VITE_API_BASE_URL=http://localhost:8000

npm run dev
```

Frontend will be running at `http://localhost:5173`.

---

## 🐳 Docker Setup (Recommended)

```bash
# From the project root
cp backend/.env.example backend/.env
# Edit backend/.env with your real credentials

docker-compose up --build
```

This starts:
- MongoDB on port `27017`
- Backend (FastAPI) on port `8000`
- Frontend (Nginx-served React build) on port `5173`

---

## ☁️ Production Deployment

### Backend → Render
1. Push this repo to GitHub.
2. Create a new **Web Service** on [Render](https://render.com), pointing to the `backend/` directory.
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables from `.env.example` (MONGODB_URI, JWT_SECRET_KEY, GEMINI_API_KEY, NEWS_API_KEY, FRONTEND_ORIGIN, etc.)

### Frontend → Vercel
1. Import the repo into [Vercel](https://vercel.com), set the root directory to `frontend/`.
2. Framework preset: **Vite**
3. Add environment variable `VITE_API_BASE_URL` pointing to your deployed Render backend URL.
4. Deploy.

### MongoDB → Atlas
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Whitelist your Render backend's IP (or `0.0.0.0/0` for simplicity in dev).
3. Copy the connection string into `MONGODB_URI`.

---

## 🔑 API Endpoints

| Method | Endpoint                          | Description                          |
|--------|-----------------------------------|---------------------------------------|
| POST   | `/register`                       | Create a new account                  |
| POST   | `/login`                          | Authenticate and receive a JWT        |
| POST   | `/logout`                         | Logout (client discards JWT)          |
| POST   | `/verify`                         | Submit a question for verification    |
| GET    | `/history`                        | List past verifications (supports `search`, `limit`, `skip`) |
| DELETE | `/history/{id}`                   | Delete a verification record          |
| GET    | `/history/{id}/export/pdf`        | Download a PDF report                 |
| GET    | `/history/{id}/export/json`       | Download a JSON export                |
| GET    | `/analytics`                      | Aggregate usage statistics            |
| GET    | `/profile`                        | Get current user profile              |
| PUT    | `/profile`                        | Update name / settings                |
| PUT    | `/profile/password`               | Change password                       |
| DELETE | `/profile`                        | Delete account permanently            |

All endpoints except `/register` and `/login` require an `Authorization: Bearer <token>` header.

---

## 🧠 How Verification Works

1. **Generate** — Gemini 2.5 Flash produces a natural-language answer to the user's question.
2. **Extract** — Gemini extracts every atomic, independently-checkable factual claim from that answer.
3. **Gather Evidence** — For each claim, the backend concurrently queries Wikipedia, Wikidata, Crossref, News API, and DuckDuckGo.
4. **Judge** — Gemini classifies each claim as `verified`, `partially_verified`, `hallucinated`, or `unverifiable`, with a confidence score and explanation.
5. **Score** — A weighted trust score and average confidence score are computed across all claims.
6. **Persist** — The full result is saved to MongoDB under the user's history.

---

## 📄 License

MIT License — feel free to use this project as a foundation for your own SaaS product.

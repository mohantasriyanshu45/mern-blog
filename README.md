# MERN Blog (Docker + Compose + GitHub Actions + Render)

Run locally with Docker:  `docker compose up --build`
Frontend: http://localhost:3000   Backend: http://localhost:5000/api/health

Run without Docker:
  cd backend  && npm install && cp .env.example .env && npm run dev
  cd frontend && npm install && npm run dev

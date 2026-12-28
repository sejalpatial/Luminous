# Luméra

**A skincare discovery prototype for India.**

> Clarity for your skincare choices.

Luméra aims to help people compare skincare products using independent experiences and personal preferences. The current prototype demonstrates the interface with illustrative content.

## Status — Phase 1.4 homepage awaiting final visual approval

The React homepage ends with the photographic category carousel and footer. Find My Match (`/find-my-match`), Community (`/community`) and review submission (`/review/new`) have dedicated placeholder routes. The homepage links to these journeys without adding promotional sections. The backend, database, review analysis and AI matching remain planned.

## Planned highlights

- Guest browsing and personalised discovery across moisturisers, sunscreens, cleansers, serums and toners.
- Suitability scores separate from evidence confidence; transparent reasons and limitations.
- Category-aware aspect sentiment, similar-profile experiences and expandable source evidence.
- Comparison of up to three products, wishlist, and independent community reviews.
- Advanced evidence-grounded RAG assistant and LangGraph orchestration only after core services work.

## Project documentation

| File | Purpose |
|---|---|
| [docs/PRD.md](docs/PRD.md) | Product requirements, scope, trust and acceptance criteria |
| [docs/UI_UX.md](docs/UI_UX.md) | User flows, pages, components and visual direction |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architecture, data flows, APIs and deployment |
| [docs/DATABASE_DESIGN.md](docs/DATABASE_DESIGN.md) | Proposed relational schema and migration plan |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Phased build and learning milestones |
| [AGENTS.md](AGENTS.md) | Persistent instructions for Codex |

## Repository structure

```text
BeautyLens/
├── frontend/          # React/Vite prototype
├── backend/           # FastAPI (planned)
├── data_pipeline/     # Review ingestion and processing (planned)
├── notebooks/         # ML experimentation (planned)
├── docs/
├── AGENTS.md
├── README.md
├── .gitignore
└── .env.example
```

The repository retains its original BeautyLens directory name.

## Getting started (Windows / PowerShell)

Run the frontend locally with Node.js 22.12+ and npm.

```powershell
Set-Location D:\BeautyLens\frontend
npm ci
npm run dev
```

Use `npm run build` for production and `npm run preview` to inspect the build.

## Project decisions

The frontend uses React and Vite. FastAPI and PostgreSQL are planned. The backend will be a modular monolith. Hosting options and data permissions still require validation.

Luméra is an informational discovery tool, not medical advice or a guarantee that a product is safe or effective. Real evidence and source permissions are prerequisites for production recommendations.

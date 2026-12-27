# BeautyLens

**AI-powered skincare discovery and review intelligence for India.**

> Beyond the hype. Find your match. (Proposed tagline)

BeautyLens helps people explore skincare products, discover matches for their preferences, understand independent user experiences and compare alternatives without spending hours across review platforms.

## Status — Phase 0, 28 December 2026

The developer reported that the repository at `D:\BeautyLens` has been scaffolded, with empty development directories and documentation templates. This package supplies the consolidated planning baseline (v2.0). No React or FastAPI application, database, dataset, ML model, agent, live deployment or working feature has been implemented or verified by this package. The developer should review the documentation, check Git status and commit the foundation before Phase 1.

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
├── frontend/          # React/Vite (planned)
├── backend/           # FastAPI (planned)
├── data_pipeline/     # Review ingestion and processing (planned)
├── notebooks/         # ML experimentation (planned)
├── docs/
├── AGENTS.md
├── README.md
├── .gitignore
└── .env.example
```

The scaffold includes .gitkeep in otherwise empty development directories. The ZIP intentionally contains only the seven documentation files, not existing configuration, source code or Git metadata.

## Getting started (Windows / PowerShell)

1. Extract the ZIP contents into the existing `D:\BeautyLens` repository, replacing the seven draft documents after reviewing them. Do not replace the whole repository.
2. Open the repository in VS Code and check prerequisites:

```powershell
Set-Location D:\BeautyLens
node --version
npm --version
git --version
python --version
git status
```

3. Check free disk space before dependency installation; Codex previously reported no free space on C:. Free space safely or adjust tool caches with care.
4. Review documentation and commit the foundation. Confirm no secrets are staged:

```powershell
git add README.md AGENTS.md docs/
git diff --cached
git status
git commit -m "Document BeautyLens product and architecture baseline"
```

If the original scaffolding remains uncommitted, inspect and stage its safe files separately or in the same commit. Push to your own GitHub repository when configured.

5. Open Codex at the repository root. Ask it to read AGENTS.md and docs/ROADMAP.md and plan **Phase 1.1 only**. There is no install or run command yet, because application scaffolding is deliberately deferred.

## Project decisions

React/Vite, FastAPI and PostgreSQL are the planned foundation. The backend will be a modular monolith; pgvector, NLP, LLM/RAG and LangGraph will be added when needed. Hosting should target free tiers where feasible, not require EC2. Specific provider quotas, dataset access, model selection, authentication details and scoring weights are subject to validation.

BeautyLens is an informational discovery tool, not medical advice or a guarantee that a product is safe or effective. Real evidence and source permissions are prerequisites for production recommendations.

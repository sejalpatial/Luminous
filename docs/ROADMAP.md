# Luméra — Incremental Roadmap

**Status:** The local frontend through Phase 1.4 is awaiting final homepage approval. The category carousel and footer complete the homepage. Find My Match, Community and review submission have dedicated placeholder routes. Backend, database and AI work remain planned.

## 1. Development approach
Build one verified vertical slice at a time. Understand → design → plan → give Codex a limited task → inspect generated code → test → knowledge check → Git commit (with approval). Never advance automatically. End each phase with a runnable/testable deliverable, actual test results, limitations and learning recap. Keep docs current and treat new design decisions as versioned changes.

Target roughly 10–12 flexible weeks as an aspirational plan, not a deadline; data permissions and validation can extend it. Phase 7 is the first complete intelligent MVP target; Phase 8 adds public community contributions. Five categories remain launch scope, but validate moisturisers end-to-end first. Begin source feasibility checks early during planning/initial frontend, even though full ingestion is Phase 4. No paid hosting without approval.

## 2. Phase milestones

| Phase | Work | Learning and exit criteria |
|---|---|---|
| 0 — Plan/setup | PRD, UI/UX, architecture, database, repo docs, Git | Review baseline, verify files and prerequisites, address C: storage, commit foundation |
| 1 — Frontend prototype | React/Vite, design system, routing, animated pages, mock data | Working responsive prototype; routes, filters, quiz, tray, evidence expansion and states tested; mocks marked |
| 2 — Backend/catalogue | FastAPI, Pydantic, SQLAlchemy, PostgreSQL, Alembic, seed data, API integration | Explain REST, validation, ORM, migrations; catalogue CRUD as needed, pagination/filtering, automated API tests; replace fixtures through adapter |
| 3 — Auth/profile | Secure auth, saved profile, wishlist, guest continuation | Explain auth/authorization, database relationships; guest browsing works, ownership and edit/delete tested |
| 4 — Review collection | Validate permissions, pilot curated dataset, ingestion, cleaning, dedup, attribution, explicit metadata | Explain ETL, provenance, language and data quality; traceable eligible reviews, reproducible pipeline, unknowns preserved |
| 5 — Review intelligence | Label/evaluate sentiment, aspects, topic clusters, embeddings, multilingual handling, pgvector | Explain precision/recall/F1, confusion matrix, leakage, semantic search; held-out metrics and error analysis documented |
| 6 — Ranking | Content-based features, strict constraints, suitability, separate confidence, reasons | Explain cold start, scoring, evidence strength; test sparse/contradictory data and hard exclusions; no fabricated scores |
| 7 — Product intelligence + comparison | Actual evidence summaries, visual analytics, filters, compare unit pricing, grounded explanation | MVP acceptance criteria verified; all launch category catalogue and evidence status represented; no unsupported claims |
| 8 — Community/trust | Review submission, disclosure, photos, moderation, reporting and helpful votes | Explain authenticated CRUD, upload security, moderation; verify statuses, duplicate handling, permissions |
| 9 — RAG assistant | Structured query constraints, SQL/vector retrieval, grounded answer | Evaluate retrieval relevance, citations, abstention and prompt-injection resistance; answer from actual evidence |
| 10 — Multi-agent | LangGraph state, routing, research/intelligence/explanation and validation | Compare simpler baseline to agent workflow; bounded steps/retries, structured outputs, failure paths; justify each agent |
| 11 — Release/portfolio | Testing, performance/accessibility, security, deployment, CI, README, demo and interview prep | Verified free-tier feasibility or local demo, live test if deployed, documentation and reproducible evaluation; no inflated claims |

## 3. Phase 1 detailed tasks (next)

| Task | Scope | Stop/check |
|---|---|---|
| 1.1 | Initialise React + Vite only in existing frontend/; verify Node/npm, dev server/build | Explain package.json, src, entrypoint, development vs production; build passes |
| 1.2 | Design system tokens, typography, basic reusable buttons/cards and responsive layout | Verify contrast, font fallback, component consistency |
| 1.3 | React Router, nav/footer, route placeholders, mobile menu | Routes/navigation and keyboard focus work; no backend |
| 1.4 | Luméra homepage through the photographic category carousel and footer | Responsive layout, keyboard navigation, reduced motion and visual approval |
| 1.5 | Five category tiles and reusable category routing | Correct navigation and responsive images |
| 1.6 | Mock catalogue, product cards, search/filter/sort and loading/empty/error | Tests for filters/sorting and fixtures marked fictional |
| 1.7 | Full-page questionnaire with persistent in-session state, validation, back/skip | Guest path works; skin/sensitivity separated, strict exclusions identified |
| 1.8 | Mock recommendation cards, criteria editing, score/confidence distinction | Explicit demo assessment; no actual AI claim |
| 1.9 | Product dashboard, summary, aspect visualisation, evidence expansion, People Like Me | Realistic fictional examples with traceable fixture IDs; negative/unknown states |
| 1.10 | Floating compare tray max 3 and comparison page | Add/remove/clear, max limit, unit-price calculations tested |
| 1.11 | Community, write-review, wishlist, authentication and profile UI | Clearly prototype-only forms; no fake secure sessions or stored reviews |
| 1.12 | Refine motion, accessibility, responsive layouts, build and end-to-end tests | Test desktop/mobile, navigation, keyboard, reduced motion and error states; record limitations |

Do not install FastAPI, database/vector infrastructure, ML dependencies or agents during Phase 1. At 1.1 avoid installing every UI library upfront; review existing setup first, then add only what task needs. Final UI may change after actual browser review.

## 4. Proposed weekly pacing
Weeks 1–2: Phase 0/1; week 3: backend; week 4: accounts; week 5: review pipeline; week 6: NLP; week 7: ranking; week 8: MVP dashboard; week 9: community; week 10: RAG; week 11: agents; week 12: release/portfolio. Adjust for college, learning pace, source availability and test quality. Tests and documentation happen throughout, not only in week 12.

## 5. Validation and risk gates
- Data: confirm rights, permitted fields/retention, source attribution and usable product-specific evidence before scaling. Proposed 50–100 products/2,000+ reviews are exploration targets, not launch promises.
- ML: use annotated held-out data, stratify by category/language, dedup before splitting, document baselines and limitations.
- Recommendation: version scoring rules, test constraints and unknown information, evaluate ranking and explanation quality with manually reviewed scenarios.
- Trust: test account ownership, profile deletion, disclosure, review moderation, unsupported claims, source removal and low-evidence abstention.
- Release: run frontend/backend builds/tests and end-to-end checks; confirm hosting quotas/cost before provisioning, no secrets in Git, no misleading resume claims.

## 6. First Codex task after documentation review

Use this prompt in the root of the existing BeautyLens repo:

> Read AGENTS.md, README.md and docs/ROADMAP.md, docs/UI_UX.md and docs/ARCHITECTURE.md. We are starting Phase 1.1 only. Inspect the existing frontend folder and Git status first; report Node/npm availability and any storage or configuration blockers. Explain how React and Vite work together, your proposed minimal setup, files to change and commands to run. Then initialise a minimal React + Vite frontend inside frontend/ without creating a nested project directory, preserving existing files and documentation. Do not implement the full UI, routing, backend, database, ML or agents. Use compatible versions and the minimum required dependencies; do not overwrite user changes. Check the app builds and report actual test/build results and how to run it, explaining the key entrypoint and configuration files. Stop after Phase 1.1. Do not commit without permission.

If Codex asks for approval, review its plan before proceeding. At the end, share its file list, command outputs and questions for the mentorship walkthrough.

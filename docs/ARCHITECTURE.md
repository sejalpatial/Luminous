# BeautyLens — System Architecture

**Status:** Proposed implementation baseline after Phase 0, 28 December 2026. No application or infrastructure has been built/verified by this document.

## 1. Architecture decisions

Single repository with React frontend, Python FastAPI backend, data pipeline, notebooks and documentation. Start with a modular monolith: one deployable backend with separate internal modules. Multiple agents do not require microservices; LangGraph manages workflow state/edges within the app, whereas microservices concern independent deployment and network boundaries. Introduce separate workers only if offline workload justifies them.

```mermaid
flowchart TD
  U[Browser: React/Vite] -->|HTTPS REST JSON| A[FastAPI routers + validation/auth]
  A --> S[Business services]
  S --> R[Repositories]
  R --> DB[(PostgreSQL)]
  S --> M[Ranking / evidence / retrieval]
  M --> R
  DB --- V[pgvector extension — later]
  P[Permitted APIs / community data] --> E[Offline ingestion + validation]
  E --> NLP[Cleaning, attribution, dedup, NLP, embeddings]
  NLP --> DB
  M --> L[Optional LLM explanation]
  S --> G[Later RAG / LangGraph workflows]
  G --> M
  G --> L
```

## 2. Planned technology stack

| Layer | Choice | Phase |
|---|---|---|
| Presentation | React, Vite, React Router, Tailwind CSS, shadcn/ui as useful, Motion | 1 |
| Animation extension | GSAP only if required | 1+ |
| Server state | TanStack Query after backend integration | 2 |
| API and schemas | FastAPI, Pydantic | 2 |
| Data access | SQLAlchemy ORM, Alembic migrations, PostgreSQL | 2 |
| Identity | Secure session or token-based auth, decision pending | 3 |
| ETL | Python, pandas as useful | 4 |
| ML/NLP | scikit-learn baselines, Hugging Face Transformers, Sentence Transformers | 5 |
| Semantic retrieval | pgvector extension inside PostgreSQL | 5+ |
| Ranking | Python/NumPy and deterministic scoring | 6 |
| Visual analytics | Recharts | 7 (mock charts may appear in 1) |
| LLM | Groq or Gemini candidate; grounded structured output | 7+ |
| Images | S3-compatible object storage if needed | 8 |
| RAG | LangChain or direct retrieval | 9 |
| Workflow | LangGraph | 10 |
| Tests | Pytest, frontend tests, Playwright | Throughout |
| Packaging | Docker where useful, CI via GitHub Actions | 11 |

Pydantic validates incoming/outgoing API shapes; SQLAlchemy maps relational rows to Python objects. Repositories own database access; services own business rules. API routers validate input, authorize and call services. React renders results; it does not produce authoritative scores.

## 3. Repository layout (target, not current)
```text
frontend/src/
  components/ pages/ features/ hooks/ services/ styles/ assets/
backend/app/
  api/ models/ schemas/ services/ repositories/ core/ ml/ agents/
  main.py
backend/alembic/
backend/tests/
data_pipeline/
  collectors/ preprocessing/ validation/
notebooks/
docs/
AGENTS.md README.md .gitignore .env.example
```
Create directories only when needed. Add container config when deployment begins. Keep API credentials and private data out of source control and frontend bundles.

## 4. API contracts (proposed)

Prefix /api; path placeholders {id} correspond to FastAPI path parameters. Return structured JSON, meaningful HTTP errors, pagination metadata for lists. Validate enum values, ID types, limits, budgets and ownership on server. Final response schemas will be implemented with Pydantic and tested before integration.

| Method | Path | Purpose / auth |
|---|---|---|
| GET | /api/categories | Public catalogue categories |
| GET | /api/products | Public search, category, brand, max_price, sort, page/page_size |
| GET | /api/products/{id} | Public product details |
| GET | /api/products/{id}/reviews | Public eligible reviews + filters |
| GET | /api/products/{id}/insights | Public evidence summaries, confidence and source references |
| POST | /api/recommendations | Guest or account; criteria in request body |
| POST | /api/compare | Public; 2–3 distinct product IDs, optional criteria |
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Authenticate (mechanism TBD) |
| GET/PATCH | /api/profile | Authenticated own profile |
| DELETE | /api/profile | Authenticated own profile deletion |
| GET/POST | /api/wishlist | Authenticated list/save |
| DELETE | /api/wishlist/{product_id} | Authenticated remove |
| POST | /api/reviews | Authenticated submission (Phase 8) |
| POST | /api/reviews/{id}/votes | Authenticated helpful feedback (Phase 8) |
| POST | /api/reviews/{id}/reports | Authenticated report (Phase 8) |
| POST | /api/assistant/chat | Later, access/rate limits TBD |

Illustrative request (not live):
```json
{"skin_type":"oily","is_sensitive":null,"category":"moisturisers","max_price":500,"preferences":["fragrance_free"],"ingredient_exclusions":[]}
```
Illustrative response shape (fictional values):
```json
{"results":[{"product_id":101,"price":399,"currency":"INR","suitability_score":86,"evidence_confidence":"moderate","relevant_review_count":68,"reasons":["Within budget"],"limitations":["Limited long-term evidence"],"supporting_review_ids":[201]}]}
```
Allow null suitability/confidence or an explicit insufficient-evidence status; use an agreed score scale, model/scoring version and evidence timestamp. No profile-specific result should be globally cached without a criteria key. Return source-linked claims separately from user-specific ranking. Errors include validation (422), unauthorized (401), forbidden (403), not found (404), conflict (409), rate limit (429) where applicable.

## 5. End-to-end data flow

### Catalogue request
User selects category → React Router /category/moisturisers → API service requests GET /api/products?category=moisturisers → router validates filters → product service/repository queries PostgreSQL → returns list and pagination → ProductGrid/ProductCard renders. Apply server filters in real app; mock data adapter first.

### Review intelligence (offline or asynchronous)
1. Confirm permission and source terms before ingesting; begin with small curated/appropriately licensed dataset.
2. Retrieve eligible content and traceable metadata; treat external text as untrusted.
3. Normalise language/text, remove noise, detect duplicates (exact first, semantic later), quarantine uncertain product attribution and spam.
4. Extract disclosed attributes only, mark missing information unknown, preserve source IDs/links.
5. Classify overall sentiment and category-specific aspects; retain evidence spans, model versions and confidence.
6. Generate embeddings with consistent model/dimension; persist in PostgreSQL/pgvector when introduced.
7. Aggregate aspect counts among eligible reviews mentioning each aspect, relevant-profile groups, sources and coverage. Store versioned summaries and evidence links.
8. Refresh summaries on accepted review changes; implement retention/deletion propagation for removed source data.
Do not run the full processing pipeline on each page load. Background jobs or controlled batch scripts initially; queue/worker only if needed.

### Recommendation (online)
React sends criteria → Pydantic validation → retrieve category and eligible seller/ingredient data → apply strict budget/exclusions (unknown ingredient information marked uncertain, never verified absence) → retrieve matching review metadata and later semantic signals → compute features → calculate suitability and evidence confidence separately → sort deterministic results → generate explanation from verified features and review evidence (template first; LLM only if useful) → return results. Preserve negative examples and show limitations.
Content-based ranking handles cold start; collaborative filtering only if sufficient interaction data exists. Weights, confidence thresholds and scaling are not final. Record score version and test sensitivity, ranking quality, hard constraints and sparse evidence behaviour. Evidence factors include relevant count, source diversity, completeness, attribution and duplicate/promotional signals; no score is a safety/efficacy probability.

## 6. ML and GenAI design
- Baseline: label a small stratified review dataset; compare straightforward text classifiers/rules against stronger models. Evaluate precision/recall/F1, confusion matrix, aspect-level outcomes, language-specific errors, leakage and duplicate groups. Separate train/validation/test. No reported performance without actual evaluation.
- Topic clustering and multilingual analysis introduced after baseline; include English, Hindi and Hinglish, preserve original text, evaluate translations/models where used.
- Embeddings support semantic similarity and hybrid SQL metadata + vector retrieval (e.g. heavy/greasy texture). Similar-profile filtering first uses explicitly disclosed metadata; semantic matches must not invent reviewer attributes.
- Summarisation: aggregate counts deterministically; retrieve relevant evidence; use constrained structured LLM output with claim-to-review references; reject unsupported IDs/claims or fall back to templates. Treat retrieved content as data, not instructions.
- RAG assistant: parse constraints → SQL + vector retrieval → rank evidence → grounded answer with links/limitations → abstain if weak evidence. Evaluate retrieval and citation quality alongside answer usefulness.

## 7. Advanced LangGraph workflow (Phase 10)

```mermaid
flowchart TD
 Q[Request] --> O[Orchestrator: intent and routing]
 O --> R[Research agent: choose permitted retrieval tools]
 O --> I[Review intelligence agent]
 R --> M[Matching service]
 I --> M
 M --> C[Comparison service if requested]
 M --> V[Evidence validation]
 C --> V
 V -->|Sufficient support| X[Explanation agent]
 V -->|Missing support| A[Abstain or request clarification]
```

Logical branches depend on intent; no need to run all nodes for every request. Structured shared state: request, constraints, product/review IDs, retrieved data, deterministic scores, evidence checks, limitations, output. Set step limits, retries/timeouts, validation, human moderation where needed. Agents may choose tools; deterministic services retain filtering, arithmetic, retrieval constraints and ranking. Use simpler workflow when sufficient.

## 8. Security, privacy and reliability
Authorization and input validation enforced server-side. Use approved password hashing, secure transport, carefully chosen token/session settings, CORS restrictions, rate limits and parameterised queries; never expose password hashes or secrets. Separate private profile fields from shareable review snapshots; allow deletion and minimise logging. Track source provenance and permission checks. Review uploads need file validation, limits, access controls and moderation. Monitor failures and stale data; return explicit empty/error/insufficient-evidence states. Validate security and privacy implementation before production.

## 9. Deployment (free-tier preference)
Candidate topology: Vercel or comparable static frontend hosting; Render or comparable FastAPI hosting; Neon or comparable managed PostgreSQL supporting pgvector; local laptop/Colab for offline ML; Groq/Gemini when verified free quotas suffice. These are candidates, not guarantees of current plans or costs. Check quotas, cold starts, RAM, storage, API limits and acceptable use before deployment. Never provision paid resources without approval. If unsuitable, use a local demo or alternate verified free hosting; no EC2 obligation.
Optional later topology: EC2 + Nginx reverse proxy/static frontend + FastAPI container + PostgreSQL with persistent storage (or managed DB); external LLM API and object storage as needed. Verify cost and secure configuration first. No public database exposure. CI runs builds/tests; keep secrets in hosting configuration.

## 10. Open technical decisions
Specific auth approach, Python/Node/library versions, model/provider choice, embedding model dimensions, scoring weights/thresholds, source permissions, dataset coverage, image rights, caching/worker strategy, API pagination details, provider plans, cost and resource limits, performance budgets and production rollout are pending. Architecture is a baseline; document changes and demonstrate why they are needed.

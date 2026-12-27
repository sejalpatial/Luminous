# BeautyLens — Database Design

**Status:** Proposed schema, Phase 0. No database, migrations or tables currently verified implemented. Refine constraints and migrations with the corresponding feature. PostgreSQL chosen for relationships; JSONB for flexible attributes and pgvector for later embeddings.

## 1. Conventions
PK = primary key; FK = foreign key; UQ = unique. Use integer identity IDs for catalogue/analysis, UUID for user IDs. Specify NOT NULL for required fields and nullable unknowns explicitly. Use timestamps with time zone (UTC storage), NUMERIC for money/quantity, INR currency by default. Use controlled enums or checks defined in code/migrations. Keep source metadata and model versions; do not duplicate brand/category details. JSONB is useful for variable preference arrays and statistics, not a replacement for foreign keys. Decide actual column types/precision and delete behaviour in migration review.

## 2. Core catalogue (Phase 2)

| Table | Proposed columns and constraints |
|---|---|
| categories | id PK, name UQ required, slug UQ required, description nullable, image_url nullable |
| brands | id PK, name UQ required, description nullable, website_url nullable, logo_url nullable |
| products | id PK, brand_id FK required, category_id FK required, name required, slug UQ, description nullable, image_url nullable, formulation_version nullable, source_url nullable, last_checked_at nullable, ingredient_coverage status (unknown/partial/complete), created_at, updated_at |
| product_variants | id PK, product_id FK, package_size NUMERIC > 0 when known, unit (ml/g/etc), variant_name nullable; distinguish reformulations rather than merge different formulas |
| seller_listings | id PK, variant_id FK, seller_name, price NUMERIC >= 0 when known, currency, purchase_url, last_checked_at, availability nullable; unique stable seller/variant listing identity |

Use a separate package variant and offer so different sizes and seller prices do not duplicate product identities. Price per ml/g calculated from a specific listing and comparable quantity; never convert mass to volume without valid density data. Missing price is unknown; do not treat as zero. Track ingredient/formulation coverage and version changes.

## 3. Accounts/profile (Phase 3)

| Table | Proposed columns and constraints |
|---|---|
| users | id UUID PK, name, normalised email UQ, password_hash (never plaintext), role, created_at, updated_at |
| skin_profiles | id PK, user_id FK UQ, skin_type (oily/dry/combination/normal/unsure), is_sensitive BOOLEAN nullable, concerns JSONB, preferences JSONB, default_budget NUMERIC nullable, climate nullable, gender nullable if collected, updated_at |
| wishlists | user_id FK, product_id FK, saved_at; composite PK (user_id, product_id) |
| ingredients | id PK, inci_name UQ, common_name nullable, description nullable |
| product_ingredients | product_id FK, ingredient_id FK, ingredient_order nullable, source_url, formulation/version info as needed; composite PK (product_id, ingredient_id) within the initial current-formulation model |
| user_ingredient_exclusions | profile_id FK, ingredient_id FK, exclusion_type (strict or preference); composite PK (profile_id, ingredient_id) |

At most one saved skin profile per user. Guest preferences remain temporary state/request data; no mandatory user row. Sensitive profile data optional, hidden by default. Review snapshots store explicit consented disclosures independently so editing private profile doesn't retroactively change review statements. Profile deletion removes exclusions; review/user deletion policy is decided with privacy requirements before release. Offer free-text exclusion handling only with clear unresolved/unknown mappings, never silently ignore.

## 4. Reviews, provenance and intelligence (Phases 4–7)

| Table | Proposed columns and constraints |
|---|---|
| reviews | id PK, product_id FK, user_id FK nullable for external sources, origin (external/community), review_text, rating NUMERIC nullable, reported_skin_type nullable, reported_sensitivity nullable, reported_concerns JSONB nullable, reported_climate nullable, usage_duration nullable, purchase_status (purchased/gifted/unknown/etc), verification_status separate, gifted_disclosure nullable, sponsorship_disclosure nullable, language nullable, moderation_status, review_date nullable, created_at, updated_at |
| review_sources | id PK, review_id FK, platform/source name, external_review_id, source_url, collected_at, attribution_confidence nullable, permission/retention reference, UQ(platform, external_review_id) for known stable IDs |
| review_analysis | id PK, review_id FK, overall_sentiment, sentiment_confidence nullable, embedding VECTOR(dim TBD) later, model_version, analysed_at; define unique review/model-version strategy |
| review_aspects | id PK, analysis_id FK, aspect_name, sentiment, evidence_text, confidence nullable; keep traceability to original text |
| product_insights | id PK, product_id FK, summary, aspect_statistics JSONB (counts, denominators), eligible_review_count, evidence_confidence, analysis_version, generated_at; distinguish current and historical versions |
| insight_evidence | id PK, insight_id FK, review_id FK, claim_text or stable claim_id; unique claim/review pair when possible |

Community reviews require an authenticated user on submission. External reviewer accounts are not created artificially; original ID/source may be stored only where allowed. Ratings are null if absent; no fabricated star ratings. Purchase and verification statuses are separate. Moderation distinguishes pending, accepted, rejected, removed or other agreed states; only eligible accepted reviews enter insights. Track product attribution and duplicate groups in pipeline metadata or an extension table when needed. Model confidence is distinct from product evidence confidence.

User-specific suitability and evidence assessments are computed per request from profile/criteria and eligible evidence, not a single permanent product field. product_insights.evidence_confidence represents general evidence coverage, not a user-specific guarantee. If caching rankings later, key by criteria, model/data version and expiry.

## 5. Community extension (Phase 8)

| Table | Proposed columns and constraints |
|---|---|
| review_votes | user_id FK, review_id FK, created_at; composite PK or unique pair |
| review_reports | id PK, user_id FK, review_id FK, reason, status, created_at; moderation workflow pending |
| review_images | id PK, review_id FK, controlled storage key or URL, created_at, moderation status |

Comments, public profiles, verification records and diary tables deferred. Images stored in controlled object storage; database stores references, not raw image bytes. Use explicit permission/consent and retention.

## 6. ER diagram (logical)

```mermaid
erDiagram
  CATEGORIES ||--o{ PRODUCTS : categorises
  BRANDS ||--o{ PRODUCTS : owns
  PRODUCTS ||--o{ PRODUCT_VARIANTS : packages
  PRODUCT_VARIANTS ||--o{ SELLER_LISTINGS : offers
  PRODUCTS ||--o{ PRODUCT_INGREDIENTS : contains
  INGREDIENTS ||--o{ PRODUCT_INGREDIENTS : maps
  USERS ||--o| SKIN_PROFILES : saves
  SKIN_PROFILES ||--o{ USER_INGREDIENT_EXCLUSIONS : excludes
  INGREDIENTS ||--o{ USER_INGREDIENT_EXCLUSIONS : maps
  USERS ||--o{ WISHLISTS : saves
  PRODUCTS ||--o{ WISHLISTS : appears
  PRODUCTS ||--o{ REVIEWS : receives
  USERS o|--o{ REVIEWS : contributes
  REVIEWS ||--o{ REVIEW_SOURCES : provenance
  REVIEWS ||--o{ REVIEW_ANALYSIS : analysed
  REVIEW_ANALYSIS ||--o{ REVIEW_ASPECTS : extracts
  PRODUCTS ||--o{ PRODUCT_INSIGHTS : aggregates
  PRODUCT_INSIGHTS ||--o{ INSIGHT_EVIDENCE : supports
  REVIEWS ||--o{ INSIGHT_EVIDENCE : cites
  USERS ||--o{ REVIEW_VOTES : votes
  REVIEWS ||--o{ REVIEW_VOTES : receives
  USERS ||--o{ REVIEW_REPORTS : reports
  REVIEWS ||--o{ REVIEW_REPORTS : receives
  REVIEWS ||--o{ REVIEW_IMAGES : attaches
```

## 7. Constraints, indexes and migrations
- Enforce foreign keys, required fields, unique slugs/emails, nonnegative prices/budgets, positive quantities and valid status/rating values. Allow null only where knowledge is genuinely missing. Require correct external/community origin association at ingestion/submission. Validate source URLs and ensure each cited review belongs to the insight's product or explicitly identified comparison.
- Normalise brands/categories/ingredients; use junction tables for many-to-many relationships. Denormalised summaries must be rebuildable from source data.
- Candidate indexes: products(category_id, brand_id), variants(product_id), listings(variant_id, price), reviews(product_id, review_date), reviews(product_id, reported_skin_type), review analysis(review_id), insight(product_id, generated_at). PK/UQ already create indexes; verify actual query plans and avoid redundant indexes. Add text/vector indexes based on search requirements and dataset size.
- Alembic migrations introduced Phase 2: catalogue → accounts/profile/wishlist → reviews/sources/ingredients as needed → analysis/vector/aspects → aggregated insights/evidence → community. Each migration reviewed/tested against dev DB; seed mock records separately. Choose pgvector dimension after embedding model; re-embed/version during model changes.
- Decide cascade vs restrict per relation. Remove or anonymise private data according to policy, propagate source deletions to evidence, refresh aggregates, avoid orphan records. Test transaction rollback, duplicate ingestion and idempotent seeds.
- Keep production DB access restricted; back up and test recovery before real user data.

## 8. Unresolved physical design
Exact SQL types/lengths, identity generation, formulation-version modelling, source metadata/retention rules, deduplication representation, auth/session persistence, ingredient alias dictionary, model dimensions, index types, migration revision IDs and deployment database limits remain open. This document is not executable SQL; write actual schema through approved SQLAlchemy models/migrations and validate against tests.

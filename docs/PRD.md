# BeautyLens — Product Requirements Document (v2.0)

**Status:** Phase 0 planning baseline, 28 December 2026. All features below are planned; only repository scaffolding has been reported complete.

## 1. Vision and audience

BeautyLens helps Indian skincare consumers discover products by bringing product information, independent experiences and personalised, evidence-backed recommendations into one place. Users should make informed decisions without watching lengthy promotional videos, reading hundreds of scattered reviews or manually comparing products.

Primary audiences: budget-conscious students and young adults (18–30 proposed emphasis, not an access restriction), skincare beginners, and more experienced consumers seeking detailed comparisons. The platform is inclusive; gender is optional and not a primary ranking signal.

## 2. Confirmed product decisions

- Responsive web application for India; INR pricing.
- Five launch categories: moisturisers, sunscreens, cleansers, serums, toners. Validate the complete pipeline on moisturisers first and extend it before claiming five-category launch readiness.
- Guest browsing and guest personalisation, with registration required only for saving or contributing; profile persistence is optional.
- Both traditional browsing and Find My Match.
- Independent review community, dedicated community page plus product-page reviews; no social-media-first design.
- Link to external sellers; no in-app checkout or payment.
- Luxury editorial design, highly creative animations, responsive and accessible.
- Full-page questionnaire, visual summaries plus expandable evidence, floating comparison tray with a maximum of three products.
- Initial modular monolith and free-tier deployment preference (technical details in ARCHITECTURE).

## 3. Scope and priorities

P0 = core MVP (target through Phase 7); P1 = important enhancement/launch or subsequent iteration depending on readiness; P2 = advanced after MVP. Priorities are proposed and may evolve. Community review submission is a P1 feature in Phase 8, so the complete public product may follow MVP.

| Module | P0 — core | P1 — next | P2 — advanced |
|---|---|---|---|
| Discovery | Visual homepage, five categories, product/brand search, category/price filters, price/relevance sorting, budget collections | Trending, personalised homepage collections, recently viewed | Expanded beauty categories |
| Profile | Guest questionnaire, skin type, sensitivity separately, concerns, budget, ingredient exclusions, texture/fragrance preferences; editable saved profile | Climate preferences | Multiple profiles |
| Catalogue | Product/brand/category, image, description, variants, sourced prices, size, ingredient info when available, seller links | Formulation coverage and additional sources | Price history/alerts |
| Review intelligence | Permitted collection, attribution, deduplication, sentiment, category-aware aspects, compliments/complaints, source-linked AI summaries, similar-profile reviews | Topic clustering, multilingual English/Hindi/Hinglish evaluation and expansion, suspicious-content flagging | More source types and deeper analysis |
| Recommendation | Preference ranking, separate suitability and evidence confidence, hard constraints, deal-breakers, explanations | Semantic review matching, richer matching | Behaviour-based/hybrid ranking |
| Product details | Review dashboard, positive/negative experiences, all eligible reviews, filters, ingredients, source links, purchase/disclosure status, comparison of up to three, price per ml/g | Affordable alternatives | Extended comparisons |
| Accounts/community | Login/registration and wishlist | Submit reviews, disclosures, helpful voting, reporting, optional review photos | Purchase verification, public profiles, comments, diary |
| Advanced AI | — | — | Hybrid RAG assistant, LangGraph workflows, evidence validation, conversational comparisons, routine organiser |

## 4. Functional requirements

### Discovery and catalogue
Homepage shows brand/search, Find My Match, five visual category tiles, budget and premium collections, methodology; trending and personalised sections only when real supporting data is available (or explicitly marked mock in prototype). Browse/search by product or brand; filter price, category, brand and evidence availability; allow clear/reset, pagination or load-more. Show price, quantity/unit, seller and last checked date where known. Missing ingredients/price must be labelled unknown. No misleading popularity claims.

### Personalisation and recommendations
Full-page stepwise questionnaire captures skin type (oily/dry/combination/normal/unsure), optional sensitivity, concerns, category, budget, ordinary preferences, strict ingredient exclusions, optional climate and gender. Gender optional; sensitivity independent of skin type. Separate persistent profile and session-specific category/budget. Guest state can be temporary; saving requires explicit account action. Users edit criteria without repeating quiz.

Apply strict budget and ingredient exclusions before ranking; show ingredient information gaps explicitly, withhold claims of verified compatibility where lists are incomplete. Ranking considers profile, characteristics, preference/budget alignment and relevant experiences. Calculate suitability (e.g. 0–100 index) separately from evidence confidence using validated rules. Never label either as probability of performance or safety; omit score or state unavailable when not defensible. Display reason(s), relevant review count, limitations and evidence confidence on result cards. Do not let LLM invent scores.

### Review intelligence and product dashboard
Use eligible external reviews (e.g., permitted YouTube public comments) and later first-party reviews. Confirm permissions, terms, product attribution, source ID and URL, timestamps, duplicate status. Store metadata only if explicitly present; unknown remains unknown. No invented star ratings for comments.

Extract overall sentiment (positive/negative/neutral/mixed) and aspects. Moisturisers: hydration, texture, absorption, greasiness; sunscreens: white cast, stickiness, eye irritation, finish; cleansers: dryness, cleansing experience, irritation; serums: reported results, irritation, texture, absorption; toners: hydration, fragrance, stickiness, irritation. Aspect percentages must state denominator (eligible reviews mentioning the aspect), counts and source evidence. Summaries must include limitations and notable dissent. Do not infer product performance/medical efficacy directly from anecdotes.

Product details: gallery, brand, price, size, seller, overview, suitability when profile available, separate evidence confidence, visual review summary, positives/negatives, breakdown, People Like Me, all reviews, ingredients, disclosure/source evidence and alternatives. Highlight similar profiles by default without hiding other reviews. Filters: skin type, concerns, climate, duration, purchase status, date where known; include unknown category. Expand evidence per claim.

### Comparison and affordability
Select up to three products; floating tray supports add/remove/clear and route to comparison. Compare cost, pack size, unit price within comparable units, formulation/ingredients (unknown if absent), experiences, profile compatibility, evidence confidence and review counts. Explain similarities, differences and limitations; do not claim cheap products are equivalent replacements. Strict budgets remain respected in recommendation results.

### Community and accounts
Guests browse reviews; account required to save and submit. Preserve user intent through login and resume the action. Community submission includes product, text, date, optionally disclosed skin profile/concerns/duration, purchase/gifted/sponsorship disclosure and optional photos. No paid promotional reviews; undisclosed sponsorship prohibited. Purchase status and verification are separate; self-reported purchases not verified. Moderate spam, duplicate and suspicious reviews; allow reports; do not automatically label content fraudulent. Support edit/delete and privacy controls. Wishlist lists saved products, allows removal and comparison.

### Advanced AI assistant
Retrieve structured product data plus relevant reviews via metadata and semantic retrieval. Answer product questions, alternatives and reasons using citations to stored evidence. Abstain if insufficient; do not diagnose, prescribe treatments or guarantee suitability. Agents introduced only after deterministic ranking/retrieval work.

## 5. Main user journeys
1. Guest: home → category/search → filters → product details → evidence → external seller.
2. Personalised: home → full-page Find My Match → criteria → ranked results → details/compare → optional save (login if necessary).
3. Contributor: product/community → write review → login if required → disclosures and submission → moderation → publication.
4. Returning account: profile → saved preferences/wishlist → edit/compare/review.

## 6. Trust, non-functional requirements and scope exclusions
- Privacy: optional sensitive information, minimal collection, explicit saving, edit/delete options, restricted account access and no sensitive data in unnecessary telemetry.
- Provenance: every key generated review claim references eligible review IDs/source links; preserve dates, attribution, model version and update status. Comply with source-specific retention/deletion requirements.
- Performance: precompute review analysis and product summaries where practical; avoid reprocessing all reviews per request. Set measurable latency targets after initial benchmarks.
- Accessibility: responsive layout, keyboard navigation, labelled forms, colour contrast, reduced-motion support; animations must not block use.
- Safety: discovery/information only, no medical diagnosis or product outcome guarantees.
- No checkout, inventory, order tracking, influencer marketplace, facial diagnosis/scanning, social messaging or full beauty/haircare expansion initially.

## 7. MVP acceptance criteria
- Guests can browse all five categories, search/filter and personalise without registering.
- Results enforce strict known budget/exclusion constraints, surface uncertainty, separate suitability and confidence and explain ranking.
- Product pages show counts, contradictory evidence and source-linked insights; no fabricated evidence, unsupported percentages or fake verification.
- Users can compare up to three products with comparable unit pricing and meaningful limitations.
- Seller redirects clearly identified; prices have source/time or unavailable status.
- Accounts support login, save/remove wishlist items, profile editing/deletion and resume guest save intent.
- Loading, empty, error and insufficient-evidence states work on mobile and desktop; keyboard/reduced-motion checks completed.
- Mock content visibly labelled and never represented as real. Tested dataset/model evaluation and source permissions documented before live data release.
- Phase 8 public community acceptance: disclosures visible, reports and moderation functional, contribution requires authentication.

## 8. Open decisions and risks
Data access and rights are the largest risk. Proposed exploration target: 10–20 products/category (50–100 catalogue entries) and 2,000+ eligible reviews, not guaranteed or collected. Pilot small labelled samples first; meaningful evidence depends on diverse relevant data, not volume alone. Final dataset, source permissions, metadata coverage, multilingual model performance, confidence/ranking weights and minimum evidence thresholds remain unresolved. Exact fonts/assets, seller coverage, auth scheme, hosting provider quotas and release timeline remain flexible. Update docs and tests when decisions are validated.

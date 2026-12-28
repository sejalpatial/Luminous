# Luméra — UI/UX Blueprint

**Status:** Approved direction and proposed page blueprint from Phase 0 Session 2. The frontend prototype is in progress. Mockups, product names, counts and scores are examples only.

## 1. Experience principles
A luxury editorial skincare magazine meets an evidence-driven discovery platform. Prioritise visual clarity and user intent, not an overwhelming text dashboard. Product discovery and Find My Match receive equal homepage prominence; no forced signup. Full-page multi-step quiz, visual insight summaries with expandable evidence, floating comparison tray (max three), dedicated independent community page and reviews on product pages. Highly creative animations are an approved preference; keep the content readable and performant.

## 2. Design system (proposed tokens, adjustable)
| Token | Value |
|---|---|
| Canvas / ivory | #F8F6F0 |
| Soft sage | #A8B5A2 |
| Primary forest | #435B46 |
| Charcoal | #292B28 |
| Sand accent | #DCCDBA |
| Soft panel | #E4EADF |
| Headings/wordmark | Cormorant Garamond or similar serif |
| Body, buttons and data | Inter or similar sans-serif |

Use CSS variables / Tailwind tokens for colour, typography, spacing, radius, shadows, focus rings and motion. Check contrast of text on all backgrounds, especially muted colours and data charts; use labels/patterns, not colour alone. Provide generous whitespace, real licensed or approved editorial photography, intentional crop positions, consistent product cards and clear source/date labels. Avoid copying proprietary designs and avoid generic visual clutter.

Motion direction: editorial typographic reveal, staggered category entrances, subtle parallax or scroll-linked product photography, page transitions, hover/focus affordances and animated comparison tray. Use Motion initially; GSAP only if justified. Respect prefers-reduced-motion, avoid scroll hijacking, preserve keyboard focus and ensure interactions do not depend on hover. Optimize images and animation cost; retain usable content if animations fail.

## 3. Sitemap and routes

| Page | Route | Access |
|---|---|---|
| Home | / | Public |
| Explore | /explore | Public |
| Category listing | /category/:category | Public, reusable for all five |
| Search | /search?q=... | Public |
| Full-page quiz | /find-my-match | Public |
| Personalised results | /recommendations | Public |
| Product details | /product/:id | Public |
| Compare | /compare | Public |
| Community | /community | Public, Phase 8 functionality |
| Write review | /review/new | Authenticated, Phase 8 |
| Wishlist | /wishlist | Authenticated |
| Login/register | /login and /register | Public |
| Profile/privacy | /profile | Authenticated |
| Assistant | /assistant | Advanced, Phase 9 |

The navbar links to Home, Explore, Find My Match, Community, Search, Wishlist and Profile. The footer links home through the wordmark and includes Explore, Find My Match, Compare, Community, Wishlist and Profile. The development showcase remains at `/design-system` without a public footer link.

## 4. Main flows
- Known purchase: Home → category/search → listing/filter → product dashboard → evidence → seller.
- Confused user: Home → Find My Match → optional concerns/preferences, category and budget → rankings → product/compare → save via login if needed.
- Contributor: product or community → Write a Review → authenticate → review/disclosures → moderation → status/publication.
- Preserve guest save/contribution intent through authentication; return to original route. No mandatory quiz on registration.

## 5. Page requirements and reusable components

### Homepage
The final Phase 1.4 homepage sequence is the centred navbar, floating skincare hero, editorial problem statement, six illustrative opinions, “Less noise. More clarity.”, photographic category carousel and footer. The six opinions enter together once. The carousel is the last content section.
Find My Match, Community and review submission are dedicated route previews. They have no separate homepage promotions. The hero and clarity scene keep their existing discovery links.

### Explore / category / search
Phase 1.4 Milestone 5 implementation: the homepage gallery follows the clarity scene. Native horizontal scrolling, snap alignment, arrow buttons and keyboard-accessible links lead to the five public category previews. The original generated WebP photographs illustrate categories only. Catalogue data and listings remain planned.

Breadcrumbs, category heading, search and results count, responsive product grid, sorting, filter sidebar on desktop and drawer on mobile. General: brand, category, price, size, review count/evidence. Personalised: skin type, concerns, texture/fragrance, ingredient exclusions. Reset filters, show empty state and pagination. Preserve non-sensitive search parameters where useful. Product card contains photo, brand/name, size/price, known evidence count, details link, save and compare. Show personalised scores only when valid criteria and evidence exist.
Components: ProductGrid, ProductCard, FilterPanel, SortControl, SearchBar, Pagination, CompareTray.

### Find My Match
Dedicated page, visible progress, back/continue, validation and accessible labels. Five main steps: skin type (+ separate sensitivity), concerns (optional), category, budget, preferences (including separately marked strict ingredient exclusions). Optional climate/gender only where justified; unknown or skip appropriate fields. Summary/edit before submit, confirmation of criteria on results. Temporary guest state; do not silently save sensitive data. Offer optional login for persisted profile.
Components: QuizLayout, ProgressIndicator, SkinStep, ConcernsStep, CategoryStep, BudgetStep, PreferencesStep, ProfileSummary.

### Personalised results
Heading and criteria chips, inline edit/re-run, sort by preference match/evidence confidence, result cards with price, suitability score on 0–100 illustrative scale, separate confidence label, relevant review count, concise reasons, deal-breakers/limitations, details/save/compare. Use “insufficient evidence” or unavailable rather than fake assessments. Explain scores are preference indices, not efficacy/safety probabilities. No “perfect match” claims.
Components: CriteriaSummary, RecommendationCard, SuitabilityCard, EvidenceConfidence, DealBreakerNotice.

### Product details / review intelligence dashboard
Top: breadcrumbs, gallery, brand/name, price and pack size, unit price, source/time, seller links and save/compare. Profile-aware suitability only when applicable. Then Review at a Glance: concise summary, pros/cons and aspect charts (positive/negative/neutral/mixed as defined, show denominator/count). People Like Me highlights similar disclosed profiles, not a hidden filter. All reviews accessible with skin type/concerns/climate/duration/purchase status/date filters and unknown values. Expandable claim evidence and original source links; show disclosure/verification distinction. Ingredients/formulation source and coverage; similar products/alternatives.
Components: ProductGallery, ProductOverview, SellerLinks, SuitabilityCard, ReviewSummary, ProsAndCons, AspectSentimentChart, SimilarProfileReviews, ReviewFilters, ReviewList, IngredientDetails, EvidenceExplorer, SimilarProducts.

### Compare
Persistent floating tray add/remove/clear, max 3 distinct IDs, actionable compare once 2 selected. Avoid obscuring page content; accessible keyboard interaction. Page has aligned columns, product photos/names, price/pack/unit price, suitability and confidence, review counts, aspects, ingredient/formulation comparison and differences. Tabs or sections Overview/Reviews/Ingredients acceptable; product details still follow summary-first approach. Explain value vs strict budget; show unknowns; no equivalence claims. Responsive horizontal scroll or stacked accessible comparison.

### Community and write-review
Independent experience feed, category/profile filters, recent/helpful views. Review card: product, text/photo, optional skin type/duration/climate, purchase/gifted/sponsorship disclosure, verification status, date, helpful and report. Do not require social follows or add messaging. Write-review form: product, experience, optional disclosed context, usage duration, purchase/gifted status, sponsorship, optional image, consent; validation, status, moderation feedback. First-party review functionality Phase 8; mock UI only in initial prototype.

### Wishlist, login and registration
Wishlist: saved cards, remove, compare, revisit insights; empty state to Explore. Guest save opens login or dedicated route, then resumes original action. Auth forms minimal, password labels, validation and recoverability; no plaintext passwords. Distinguish prototype form from real authentication. Account creation not required for browsing or recommendations.

### Profile
Account information, editable optional skin type/sensitivity/concerns, ingredient exclusions, preferences and budget; wishlist, own reviews, privacy controls to edit/delete information. Make explicit which data is private versus disclosed in reviews. Do not display private profile publicly.

### Assistant (later)
Simple conversational screen with example questions; answers use linked evidence, constraints, price and uncertainty. No medical diagnosis, guarantee or unsupported recommendation. Handle unavailable retrieval, insufficient evidence and errors.

## 6. Shared UI states and data contracts
- Success with data; loading/skeleton; empty results with next step; error with retry; insufficient evidence with explanation; unknown price/ingredients; disabled action with reason; pending moderation where relevant.
- Centralise reusable buttons, typography, badges, charts, responsive layout and accessible dialog/drawer patterns. Keep authoritative score calculation out of React.
- Phase 1: deterministic fictional fixtures, clearly labelled “Demo data”, with functional client-side filtering, questionnaire state and compare selection. No fake real purchase links, login, review submission or AI claims. Use interfaces/adapters so API integration replaces fixtures without rewrites.
- Use semantic HTML, heading hierarchy, descriptive alt text, proper labels, focus management, keyboard operability, touch targets, chart text equivalents and reduced-motion styles. Test narrow phone, tablet and desktop, including long product names, missing images and filter panels.

## 7. Review before implementation
Exact font files/licensing, hero imagery, visual layouts, breakpoints, animation timings, chart components, final copy and design tokens remain adjustable. Create an original high-fidelity implementation in small tasks; review actual screenshots and iterate before expanding pages. Use Git to preserve each working milestone.

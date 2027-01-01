# Landing page content review — 2026-11-06

## Content source and decisions

Primary source: the CV supplied by Oscar in this conversation. Employment,
education and performance claims are author-provided; this implementation does
not independently certify them.

- Cantonese is the primary reading language; technical names remain in English.
- Codex usage duration is omitted because the supplied CV says both four months
  and one year.
- Salary expectation and notice period are omitted from the public homepage.
- At Oscar’s request, the About content omits qualification dates. The expired
  Asana Workflow Specialist certificate is removed; WSET is omitted.
- Personal Codex/Grok workflows are separated from employer achievements.
- Product visuals are labelled functional flow diagrams, not screenshots.
- Prompt Atlas counts are omitted to avoid publishing a potentially stale count.
- Existing logistics curriculum, evidence caveats and downloadable practice pack
  are preserved. No new price, scarcity, testimonial or guarantee is introduced.

## 2026-12-09 update — product focus

- Added the two solo-built products from the supplied CV v3: a WhatsApp-first
  Hong Kong SME accounting platform (private; product name and repository not
  published) and a local-first RAG assistant (links to the public ai-server repo).
- The accounting platform is described by capability and test count only; no
  customers, revenue or production claims.
- Product cards remain functional-flow diagrams, not screenshots.
- Skills and education refreshed from CV v3: TypeScript, Node.js, FastAPI,
  SQLite, Chroma, Ollama, RAG, Docker Compose, Nginx, GitHub Actions and
  launchd; BSc dated 2026; expired Asana certificate removed.
- LinkedIn added to the footer.

## Internal proof bank

These IDs are internal editorial references; they are not displayed on the page.

| ID | Claim or artifact | Source / boundary |
| --- | --- | --- |
| PB-01 | Approx. 60% → 85%+ unit test coverage | Supplied CV; key IBM modules, Apr–Aug 2025; self-reported |
| PB-02 | More than 10 hours/week saved | Supplied CV; Venturenix recruitment automation, Jun 2023–Mar 2025; self-reported |
| PB-03 | 40% administrative processing reduction | Supplied CV; Venturenix Job Opening System, same employment period; self-reported |
| PB-04 | Prompt Atlas | Existing public tool link; functional description from supplied CV |
| PB-05 | Gemini Notebook | Existing public tool link; functional description from supplied CV |
| PB-06 | Cashline | Existing GitHub link; teaching demonstration, not a customer outcome |
| PB-07 | 1,488 summaries / 286 adverts | Supplied CV; personal Codex-assisted research, not autonomous hiring or placement results |
| PB-08 | Logistics case material | Existing CorporateTraining.jsx; preserves simulated/real-case distinctions and limitations |
| PB-09 | WhatsApp-first HK SME accounting platform | CV v3 plus private repo; ~39k LOC TypeScript/Node.js and 180 tests read from the repository on 2026-12-09; self-reported product, no customer or revenue outcome |
| PB-10 | local-first RAG assistant | CV v3 plus public repo github.com/OscarLoOscar/ai-server; 34 pytest tests read from the repository on 2026-12-09; public reference build, not a production service |

## 2027-01-01 update — AI collaboration section removed

- An "AI collaboration" section was trialled between Resources and About and
  then removed at Oscar's request: every candidate story repeated content
  already on the page (00 the accounting platform case study, 22 the
  aaronwai.com migration case in Resources; 04 and 08 were dropped earlier).
- No AI collaboration section or component ships in the page. Unpublished
  chatbox copy stays in CMUX_CHATBOX_COPY.md only.
- Also at Oscar's request, the aaronwai.com migration case, the JobsDB
  Crawling System card and the recruitment research workflow card were removed
  from Resources, and the JobsDB Crawler link was removed from README. The
  aaronwai.com card was also removed from the hero skill-card list in
  assets/money-gun/hero.js. No aaronwai.com or JobsDB reference remains on
  the page.

## Paragraph sequence

Hero + CTA → scoped outcomes → solo products and public projects → teaching
problem + three-step mechanism → curriculum + formats → professional experience →
resources → background → FAQ → Instagram contact CTA. Additional projects,
qualifications and formats use native disclosures so the main reading path
remains short.

## Verification

- Node SSR regression test: unique headings/IDs, anchor targets, local images,
  content sequence, contact routes, evidence boundaries and six course panels.
- Production build to a temporary directory, leaving published docs untouched.
- Browser: 320, 390, 393, 402, 440, 768 and 1440px; no page horizontal overflow.
- All six tabs, arrow/Home/End keys, corporate deep links, image viewer paging,
  dismissal and focus restoration checked.
- CV assertions and external project functionality were not independently audited.
- Product test counts and LOC were read directly from the repositories on 2026-12-09.

Contact uses Instagram and LinkedIn only; email, phone and WhatsApp are omitted.

Release deployment uses the existing main branch /docs GitHub Pages source.

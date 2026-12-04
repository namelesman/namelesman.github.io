# Graph Report - jormungandr  (2026-12-04)

## Corpus Check
- 43 files · ~27,027 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 352 nodes · 669 edges · 20 communities (14 shown, 6 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `66f458aa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAiChat
- terminal.tsx
- game.js
- package.json
- compilerOptions
- book.ts
- Ghost
- next
- Pacman
- Curriculo Thiago (resume PDF)
- chat/route.ts
- useLanguage
- J.A.R.V.I.S Voice Agent UI Screenshot
- Profile Photo (me.jpg)
- next.config.mjs
- GTA I CSS3D Project
- Esc keydown handler (postMessage pacman:exit)
- build.mjs
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `Terminal()` - 25 edges
2. `useLanguage()` - 24 edges
3. `BookInteractions()` - 18 edges
4. `compilerOptions` - 18 edges
5. `Ghost` - 17 edges
6. `goToSheet()` - 15 edges
7. `Pacman` - 15 edges
8. `react` - 14 edges
9. `playBeep()` - 13 edges
10. `Portfolio()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Pacman-Game repository (namelesman/Pacman-Game)` --semantically_similar_to--> `GTA I CSS3D project (JavaScript, HTML, CSS)`  [INFERRED] [semantically similar]
  public/pacman/index.html → public/Currículo Thiago.pdf
- `Home()` --calls--> `Portfolio()`  [EXTRACTED]
  app/page.tsx → components/portfolio.tsx
- `acceptCookies()` --calls--> `playBeep()`  [EXTRACTED]
  components/cookie-consent.tsx → lib/audio.ts
- `rejectCookies()` --calls--> `playBeep()`  [EXTRACTED]
  components/cookie-consent.tsx → lib/audio.ts
- `toggleLanguage()` --calls--> `playBeep()`  [EXTRACTED]
  components/language-toggle.tsx → lib/audio.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Pac-Man iframe adaptation layer (scaling, touch, Esc exit)** — public_pacman_index_canvas, public_pacman_index_swipecontrols, public_pacman_index_escexithandler, public_pacman_index_iframe_embedding [EXTRACTED 1.00]
- **Four ghost color variants in one sprite sheet** — public_pacman_ghost_blinky_sprite, public_pacman_ghost_clyde_sprite, public_pacman_ghost_pinky_sprite, public_pacman_ghost_inky_sprite [EXTRACTED 1.00]
- **Resume professional history and education** — public_curr_culo_thiago_estagio_prefeitura_jaboatao, public_curr_culo_thiago_hollow_soft, public_curr_culo_thiago_bacharel_ciencia_computacao, public_curr_culo_thiago_cs50 [EXTRACTED 1.00]

## Communities (20 total, 6 thin omitted)

### Community 0 - "useAiChat"
Cohesion: 0.70
Nodes (5): useAiChat(), send(), answerFromSite(), offline(), updateLast()

### Community 1 - "terminal.tsx"
Cohesion: 0.09
Nodes (38): chip(), downloadCv(), KONAMI, Terminal(), hire(), onOpenChange(), run(), buildProfile() (+30 more)

### Community 2 - "game.js"
Cohesion: 0.07
Nodes (37): Pac-Man Animation Sprite Sheet (animations.gif), Pac-Man Mouth Chomp Frames (8-frame strip), canvas, canvasContext, createGhosts(), createNewPacman(), createRect(), draw() (+29 more)

### Community 3 - "package.json"
Cohesion: 0.07
Nodes (38): PortfolioPage(), ReadmeViewer(), OPEN_PROJECT_EVENT, repoLinks(), repoPath(), TechIcon(), dependencies, cmdk@1.1.1 (+30 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx, jsxImportSource (+12 more)

### Community 5 - "book.ts"
Cohesion: 0.19
Nodes (23): BookInteractions(), onHashChange(), onKeyDown(), onTouchMove(), onTouchStart(), onWheel(), scrollBy(), scrollerFor() (+15 more)

### Community 7 - "next"
Cohesion: 0.13
Nodes (10): ContactPayload, escapeHtml(), getEnv(), POST(), runtime, ParticlesBackground(), next@16.1.6, nodemailer@^6.9.16 (+2 more)

### Community 9 - "Curriculo Thiago (resume PDF)"
Cohesion: 0.18
Nodes (14): Curriculo Thiago (resume PDF), Bacharel em Ciencia da Computacao - Faculdade de Boa Viagem, Competencias (JavaScript, TypeScript, Python, SQL, MongoDB, React, Node.js, NestJS, NextJS, Git, Tailwind CSS), CS50 - Harvard University (2023), Manutencao de banco de dados, Estagio Desenvolvedor - Prefeitura de Jaboatao dos Guararapes (2021-2023), Desenvolvedor Full Stack (role, 10+ years, systems security focus), GTA I CSS3D project (JavaScript, HTML, CSS) (+6 more)

### Community 10 - "chat/route.ts"
Cohesion: 0.19
Nodes (13): ChatPayload, isRateLimited(), MODELS, openStream(), parseMessages(), POST(), requestsByIp, RETRYABLE_STATUS (+5 more)

### Community 11 - "useLanguage"
Cohesion: 0.08
Nodes (34): metadata, poppins, RootLayout(), viewport, Home(), ContactPage(), CookieConsent(), acceptCookies() (+26 more)

### Community 12 - "J.A.R.V.I.S Voice Agent UI Screenshot"
Cohesion: 0.40
Nodes (6): Audio Bar Visualizer, Call Control Bar, J.A.R.V.I.S AI Assistant, LiveKit Agents, Next.js, J.A.R.V.I.S Voice Agent UI Screenshot

### Community 13 - "Profile Photo (me.jpg)"
Cohesion: 0.50
Nodes (4): Profile Photo (me.jpg), Open Graph Share Image, Thiago Medeiros (Portfolio Owner), Profile Page Photo

### Community 16 - "GTA I CSS3D Project"
Cohesion: 1.00
Nodes (3): GTA I CSS3D Project, GTA CSS3D Project Thumbnail, Top-down Car City Scene

### Community 18 - "build.mjs"
Cohesion: 0.22
Nodes (3): browser, candidates, out

## Knowledge Gaps
- **19 isolated node(s):** `Next.js`, `Audio Bar Visualizer`, `Call Control Bar`, `Open Graph Share Image`, `Thiago Medeiros (Portfolio Owner)` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 124 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useLanguage` to `terminal.tsx`, `package.json`, `book.ts`, `next`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Terminal()` (e.g. with `downloadCv()` and `onKeyDown()`) actually correct?**
  _`Terminal()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Next.js`, `Audio Bar Visualizer`, `Call Control Bar` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `terminal.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08928571428571429 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `package.json`, `chat/route.ts`, `useLanguage`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `BookInteractions()` (e.g. with `onHashChange()` and `onKeyDown()`) actually correct?**
  _`BookInteractions()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `game.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07073170731707316 - nodes in this community are weakly interconnected._
# Graph Report - webpixel  (2026-12-16)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 253 nodes · 495 edges · 12 communities (11 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6af4223c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11

## God Nodes (most connected - your core abstractions)
1. `App()` - 29 edges
2. `compilerOptions` - 19 edges
3. `react` - 15 edges
4. `lights()` - 13 edges
5. `ThreeCanvas()` - 12 edges
6. `useCursor()` - 12 edges
7. `framer-motion` - 12 edges
8. `buildPostFrontend()` - 11 edges
9. `Magnetic()` - 11 edges
10. `lucide-react` - 11 edges

## Surprising Connections (you probably didn't know these)
- `ServiceDetailModalProps` --references--> `ServicePostcard`  [EXTRACTED]
  src/components/ServiceDetailModal.tsx → src/data/studioData.ts
- `ServicePostcardsProps` --references--> `ServicePostcard`  [EXTRACTED]
  src/components/ServicePostcards.tsx → src/data/studioData.ts
- `CreativeSmartSection()` --calls--> `useCursor()`  [EXTRACTED]
  src/components/CreativeSmartSection.tsx → src/components/MagneticCursor.tsx
- `HeroSection()` --calls--> `Magnetic()`  [EXTRACTED]
  src/components/HeroSection.tsx → src/components/MagneticCursor.tsx
- `HeroSection()` --calls--> `useCursor()`  [EXTRACTED]
  src/components/HeroSection.tsx → src/components/MagneticCursor.tsx

## Import Cycles
- None detected.

## Communities (12 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.08
Nodes (48): App(), ArrowNE(), CARDS, CASES, Coin(), Cta(), Divider(), Info() (+40 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (47): dependencies, clsx@2.1.1, gsap@^3.15.1, lenis@^1.3.30, react@19.2.6, react-dom@19.2.6, simple-icons@^16.41.0, tailwind-merge@3.4.0 (+39 more)

### Community 2 - "Community 2"
Cohesion: 0.12
Nodes (42): buildBrand(), blob(), buildCluster(), buildCrystal(), BUILDERS, buildFooter(), buildHeart(), buildLiquid() (+34 more)

### Community 3 - "Community 3"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+12 more)

### Community 4 - "Community 4"
Cohesion: 0.14
Nodes (14): AnimatedCounter(), MetricsPhilosophySection(), ABOUT_PILLARS, AboutPillar, AreaItem, MetricStat, MOBILE_STACK, PORTFOLIO_WEBSITES (+6 more)

### Community 5 - "Community 5"
Cohesion: 0.19
Nodes (11): lucide-react@^1.92.0, lucide-react, react, FooterCTAProps, NAV_ITEMS, NavbarProps, BUDGET_OPTIONS, INTEREST_OPTIONS (+3 more)

### Community 6 - "Community 6"
Cohesion: 0.19
Nodes (7): CreativeSmartSection(), CreativeSmartSectionProps, FooterCTA(), Magnetic(), useCursor(), Navbar(), STUDIO_AREAS

### Community 7 - "Community 7"
Cohesion: 0.25
Nodes (8): framer-motion@^15.0.3, framer-motion, ServiceDetailModalProps, FlipPostcard(), ServicePostcards(), ServicePostcardsProps, SERVICE_POSTCARDS, ServicePostcard

### Community 8 - "Community 8"
Cohesion: 0.33
Nodes (4): HeroSection(), HIGHLIGHT_WORDS, ScrollWord(), STATEMENT_WORDS

### Community 9 - "Community 9"
Cohesion: 0.29
Nodes (4): CursorContext, CursorContextValue, CursorProvider(), MagneticProps

### Community 10 - "Community 10"
Cohesion: 0.50
Nodes (4): BrandWordmark(), GreetingMarqueeSection(), ROW_ONE, ROW_TWO

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Community 5` to `Community 0`, `Community 1`, `Community 2`, `Community 4`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`?**
  _High betweenness centrality (0.257) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.07857142857142857 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Community 5` to `Community 0`, `Community 1`, `Community 6`, `Community 7`, `Community 8`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.05117845117845118 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `Community 7` to `Community 1`, `Community 4`, `Community 5`, `Community 6`, `Community 8`, `Community 9`, `Community 10`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.12367864693446089 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
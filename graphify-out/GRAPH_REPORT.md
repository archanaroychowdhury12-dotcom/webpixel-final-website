# Graph Report - webpixel  (2026-12-16)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 242 nodes · 483 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7

## God Nodes (most connected - your core abstractions)
1. `App()` - 28 edges
2. `compilerOptions` - 19 edges
3. `react` - 15 edges
4. `lights()` - 13 edges
5. `ThreeCanvas()` - 12 edges
6. `useCursor()` - 12 edges
7. `buildPostFrontend()` - 12 edges
8. `shadowed()` - 12 edges
9. `framer-motion` - 12 edges
10. `Magnetic()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `ServiceDetailModalProps` --references--> `ServicePostcard`  [EXTRACTED]
  src/components/ServiceDetailModal.tsx → src/data/studioData.ts
- `ServicePostcardsProps` --references--> `ServicePostcard`  [EXTRACTED]
  src/components/ServicePostcards.tsx → src/data/studioData.ts
- `CreativeSmartSection()` --calls--> `useCursor()`  [EXTRACTED]
  src/components/CreativeSmartSection.tsx → src/components/MagneticCursor.tsx
- `App()` --calls--> `AchievementScene()`  [EXTRACTED]
  src/App.tsx → src/components/Scenes.tsx
- `App()` --calls--> `Avatar()`  [EXTRACTED]
  src/App.tsx → src/components/Scenes.tsx

## Import Cycles
- None detected.

## Communities (8 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.08
Nodes (48): App(), ArrowNE(), CARDS, CASES, Coin(), Cta(), Divider(), Info() (+40 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (49): dependencies, clsx@2.1.1, framer-motion@^15.0.3, gsap@^3.15.1, lenis@^1.3.30, lucide-react@^1.92.0, react@19.2.6, react-dom@19.2.6 (+41 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (36): framer-motion, lucide-react, react, CreativeSmartSection(), CreativeSmartSectionProps, FooterCTA(), FooterCTAProps, HeroSection() (+28 more)

### Community 3 - "Community 3"
Cohesion: 0.16
Nodes (37): buildBrand(), blob(), buildCluster(), buildCrystal(), BUILDERS, buildFooter(), buildHeart(), buildLiquid() (+29 more)

### Community 4 - "Community 4"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleResolution (+12 more)

### Community 5 - "Community 5"
Cohesion: 0.25
Nodes (4): BUDGET_OPTIONS, INTEREST_OPTIONS, ProjectDrawer(), ProjectDrawerProps

### Community 6 - "Community 6"
Cohesion: 0.50
Nodes (4): BrandWordmark(), GreetingMarqueeSection(), ROW_ONE, ROW_TWO

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Community 2` to `Community 0`, `Community 1`, `Community 3`, `Community 5`, `Community 6`?**
  _High betweenness centrality (0.317) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.07792207792207792 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Community 2` to `Community 0`, `Community 1`, `Community 5`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.050505050505050504 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `Community 2` to `Community 1`, `Community 5`, `Community 6`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.07138047138047138 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
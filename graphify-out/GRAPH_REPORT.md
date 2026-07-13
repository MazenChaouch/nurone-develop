# Graph Report - .  (2026-05-30)

## Corpus Check
- 158 files · ~174,606 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 523 nodes · 593 edges · 75 communities (33 shown, 42 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.8)
- Token cost: 5,800 input · 4,200 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Project Config|Project Config]]
- [[_COMMUNITY_Case Studies|Case Studies]]
- [[_COMMUNITY_Blog System|Blog System]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Case Studies|Case Studies]]
- [[_COMMUNITY_Blog System|Blog System]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_CMS Integration|CMS Integration]]
- [[_COMMUNITY_CMS Integration|CMS Integration]]
- [[_COMMUNITY_Design Tokens|Design Tokens]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Layout Components|Layout Components]]
- [[_COMMUNITY_Design Tokens|Design Tokens]]
- [[_COMMUNITY_Design Tokens|Design Tokens]]
- [[_COMMUNITY_CMS Integration|CMS Integration]]
- [[_COMMUNITY_Design Tokens|Design Tokens]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Blog System|Blog System]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Visual Effects|Visual Effects]]
- [[_COMMUNITY_Contact System|Contact System]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Visual Effects|Visual Effects]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Visual Effects|Visual Effects]]
- [[_COMMUNITY_Design Tokens|Design Tokens]]
- [[_COMMUNITY_Design Tokens|Design Tokens]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Community 35|Community 35]]
- [[_COMMUNITY_Community 36|Community 36]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Layout Components|Layout Components]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Project Config|Project Config]]
- [[_COMMUNITY_Project Config|Project Config]]
- [[_COMMUNITY_Project Config|Project Config]]
- [[_COMMUNITY_Community 54|Community 54]]
- [[_COMMUNITY_Community 55|Community 55]]
- [[_COMMUNITY_Community 56|Community 56]]
- [[_COMMUNITY_Community 57|Community 57]]
- [[_COMMUNITY_Community 58|Community 58]]
- [[_COMMUNITY_Community 59|Community 59]]
- [[_COMMUNITY_Layout Components|Layout Components]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Animation System|Animation System]]
- [[_COMMUNITY_Page Sections|Page Sections]]
- [[_COMMUNITY_Community 65|Community 65]]
- [[_COMMUNITY_Community 66|Community 66]]
- [[_COMMUNITY_Community 67|Community 67]]
- [[_COMMUNITY_Community 68|Community 68]]
- [[_COMMUNITY_Community 69|Community 69]]
- [[_COMMUNITY_CMS Integration|CMS Integration]]
- [[_COMMUNITY_Community 71|Community 71]]
- [[_COMMUNITY_Type Definitions|Type Definitions]]
- [[_COMMUNITY_Utility Library|Utility Library]]
- [[_COMMUNITY_Project Config|Project Config]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `useContact()` - 13 edges
3. `useIntro()` - 9 edges
4. `cn()` - 9 edges
5. `Nurone Design System` - 8 edges
6. `tailwind` - 6 edges
7. `aliases` - 6 edges
8. `Navbar()` - 6 edges
9. `scripts` - 5 edges
10. `Container()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `cn()` --calls--> `clsx`  [INFERRED]
  src/lib/utils.ts → package.json
- `cn()` --calls--> `clsx`  [INFERRED]
  design-system/utils/cn.ts → package.json
- `Next.js Config` --conceptually_related_to--> `Sanity Studio Config`  [INFERRED]
  next.config.ts → sanity.config.ts
- `Sanity Studio Config` --references--> `Schema Types Index`  [EXTRACTED]
  sanity.config.ts → src/sanity/schemaTypes/index.ts
- `TypeScript Config` --references--> `Design System`  [EXTRACTED]
  tsconfig.json → design-system/index.ts

## Hyperedges (group relationships)
- **WebGL Visual Effects** — aurora_Aurora, floating_FloatingLines, laser_LaserFlow, light_LightRays [INFERRED 0.90]
- **Contact Flow** — contact_ContactModal, blog_BlogCTAButton, layout_ContactProvider [INFERRED 0.90]
- **Layout Components** — component_layout_container, component_layout_section, component_layout_navbar, component_layout_footer, component_layout_section_transition, component_layout_post_hero_transition, component_layout_set_navbar_height [EXTRACTED 1.00]
- **Motion/Animation Components** — component_motion_fadeup, component_motion_stagger, component_motion_revealonscroll, component_motion_typingtext, component_motion_countup [EXTRACTED 1.00]
- **Page Sections** — component_hero_section, component_case_studies_section, component_doors_section, component_how_it_works_section, component_faq_section [EXTRACTED 1.00]

## Communities (75 total, 42 thin omitted)

### Community 0 - "Project Config"
Cohesion: 0.06
Nodes (33): dmSans, metadata, poppins, BlogCTAButton(), ContactModal(), ServiceKey, SERVICES, IntroOverlay() (+25 more)

### Community 1 - "Case Studies"
Cohesion: 0.06
Nodes (21): CaseCardState, slotToState(), smoothstep(), FooterBackgroundGradient(), TextHoverEffect(), FAQSection(), Container(), ContainerProps (+13 more)

### Community 2 - "Blog System"
Cohesion: 0.08
Nodes (21): BlogPage(), metadata, Aurora, AURORA_COLORS, NuroneFooterSection(), BlogArticlePage(), generateMetadata(), generateStaticParams() (+13 more)

### Community 3 - "Animation System"
Cohesion: 0.06
Nodes (33): Blog data, dependencies, @ant-design/icons, antd, class-variance-authority, clsx, @developer-hub/liquid-glass, framer-motion (+25 more)

### Community 4 - "Animation System"
Cohesion: 0.06
Nodes (31): CVA Variants, Design System Tokens, Framer Motion, Glassmorphism, Light Beam, Nurone Design System, Shadcn/UI, Tailwind CSS (+23 more)

### Community 5 - "Case Studies"
Cohesion: 0.07
Nodes (21): CaseStudiesSection, FAQSection, HowItWorksSection, NuroneFooterSection, TestimonialsSection, UnleashYourDreamSection, DoorsSectionClient, CountUpProps (+13 more)

### Community 6 - "Blog System"
Cohesion: 0.11
Nodes (10): BlogArticleHero(), BlogContent(), pageBtnStyle(), BlogHero(), BlogSubscribeForm(), BlogUpNext(), CATEGORIES, Category (+2 more)

### Community 7 - "Animation System"
Cohesion: 0.09
Nodes (20): FadeUpProps, StaggerProps, buttonHover, cardHover, duration, easing, fadeDown, fadeIn (+12 more)

### Community 8 - "CMS Integration"
Cohesion: 0.13
Nodes (9): builder, dataset, projectId, structure(), authorType, blockContentType, categoryType, schema (+1 more)

### Community 9 - "CMS Integration"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 10 - "Design Tokens"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+12 more)

### Community 11 - "Page Sections"
Cohesion: 0.20
Nodes (9): FAQItem, ProcessStep, SectionProps, Size, StatItem, Testimonial, Variant, WithChildren (+1 more)

### Community 12 - "Animation System"
Cohesion: 0.22
Nodes (9): TypeScript Config, Design System, Color Tokens, Dimension Tokens, Tokens Index, Motion Tokens, Typography Tokens, cn() Utility (+1 more)

### Community 13 - "Layout Components"
Cohesion: 0.29
Nodes (8): BlogCTA, BlogCTAButton, ContactModal, SERVICES, IntroOverlay, ContactProvider, IntroProvider, RootLayout

### Community 14 - "Design Tokens"
Cohesion: 0.29
Nodes (6): breakpoints, containers, radii, shadows, spacing, zIndex

### Community 15 - "Design Tokens"
Cohesion: 0.29
Nodes (6): dots, glass, gradients, lightBeam, sectionChip, shimmer

### Community 16 - "CMS Integration"
Cohesion: 0.40
Nodes (6): Next.js Config, Sanity Studio Config, Block Content Schema, Category Schema, Schema Types Index, Post Schema

### Community 17 - "Design Tokens"
Cohesion: 0.33
Nodes (5): badgeVariants, buttonVariants, cardVariants, inputVariants, textVariants

### Community 18 - "Community 18"
Cohesion: 0.40
Nodes (5): ChatGPT Button, Claude Button, Gemini Button, Grok Button, Perplexity Button

### Community 19 - "Blog System"
Cohesion: 0.40
Nodes (5): BlogArticleHero, BlogArticlePage, BlogPage, NuroneFooterSection, Home

### Community 20 - "Page Sections"
Cohesion: 0.40
Nodes (5): CaseStudiesSection, FAQSection, HeroSection, Container, Section

### Community 22 - "Visual Effects"
Cohesion: 1.00
Nodes (4): Aurora, FloatingLines, LaserFlow, LightRays

### Community 23 - "Contact System"
Cohesion: 0.50
Nodes (4): Contact context, Intro context, UnleashButton, UnleashYourDreamSection

### Community 32 - "Page Sections"
Cohesion: 0.67
Nodes (3): FooterBackgroundGradient, NuroneHoverSection, TextHoverEffect

### Community 34 - "Page Sections"
Cohesion: 0.67
Nodes (3): Logo, SectionChip, Utils

## Knowledge Gaps
- **253 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+248 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Case Studies` to `Project Config`, `Animation System`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Animation System` to `Animation System`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Why does `clsx` connect `Animation System` to `Case Studies`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _258 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Project Config` be split into smaller, more focused modules?**
  _Cohesion score 0.05660377358490566 - nodes in this community are weakly interconnected._
- **Should `Case Studies` be split into smaller, more focused modules?**
  _Cohesion score 0.06448202959830866 - nodes in this community are weakly interconnected._
- **Should `Blog System` be split into smaller, more focused modules?**
  _Cohesion score 0.08250355618776671 - nodes in this community are weakly interconnected._
# Copilot Project Instructions

## Table of Contents

- [1) Styling and UI Stack](#1-styling-and-ui-stack)
- [2) Markup, Accessibility, and SEO](#2-markup-accessibility-and-seo)
- [3) Performance, Security, and Quality](#3-performance-security-and-quality)
- [4) Architecture and Reusability](#4-architecture-and-reusability)
- [5) Tooling, Framework Usage, and Versioning](#5-tooling-framework-usage-and-versioning)
- [6) Documentation and Comments](#6-documentation-and-comments)
- [7) Change Control and Communication](#7-change-control-and-communication)
- [8) Implementation Response Requirements](#8-implementation-response-requirements)
- [9) Custom Agents and Skills](#9-custom-agents-and-skills)

## 1) Styling and UI Stack

Reference:

- Skill: `.github/skills/ui-stack.skill.md`

1. Always use SCSS instead of plain CSS files.
2. Always use Tailwind CSS and shadcn/ui for UI implementation.
3. Always use HTML5 and CSS3 standards.
4. Use `rem` instead of `px` for margin, padding, font-size, and gap.
5. Use BEM naming for CSS classes when custom classes are needed.
6. Prefer CSS Grid over Flexbox when both solve the layout clearly.

## 2) Markup, Accessibility, and SEO

Reference:

- Skill: `.github/skills/a11y-seo.skill.md`

1. Always use semantic HTML.
2. Always consider accessibility (a11y) in structure, interactions, and labels.
3. Always consider SEO best practices for pages and metadata.

## 3) Performance, Security, and Quality

Reference:

- Agent: `.github/agents/quality-security.agent.md`
- Skill: `.github/skills/performance-security.skill.md`

1. Always consider performance in implementation decisions.
2. Always consider code quality and security.
3. Always follow implementation best practices.

## 4) Architecture and Reusability

Reference:

- Agent: `.github/agents/frontend-implementation.agent.md`

1. Always create atomic components.
2. Components must be reusable for future use.

## 5) Tooling, Framework Usage, and Versioning

Reference:

- Agent: `.github/agents/frontend-implementation.agent.md`
- Agent: `.github/agents/quality-security.agent.md`
- Skill: `.github/skills/tooling-stack.skill.md`

1. Always use official documentation when solving or implementing features.
2. Always use built-in framework options first; if unavailable, then create a custom solution.
3. Always check package versions and implement features based on the installed versions.
4. Use the approved app toolset whenever needed (based on feature requirements):
   - `react-icons`
   - `shadcn/ui`
   - `Tailwind CSS`
   - `GSAP`
   - `framer-motion`
   - `SCSS`
   - State management: `zustand` or `Redux Toolkit`
   - `Axios`
   - `TanStack Query`
   - `next-nprogress-bar`
   - `Three.js`
   - `TypeScript`
   - `react email`

## 6) Documentation and Comments

Reference:

- Agent: `.github/agents/feature-docs.agent.md`
- Skill: `.github/skills/docs-comments.skill.md`

1. Always use Better Comments style and JSDoc for commenting.
2. For every implemented feature, create documentation in:
   - `.doc/features/[feature_name]/`
3. Each feature document must include:
   - Implementation details
   - Usage instructions
   - One practical example
   - Alternative approaches

## 7) Change Control and Communication

Reference:

- Agent: `.github/agents/quality-security.agent.md`

1. If a requested change appears incorrect or uses a wrong tool/approach, explicitly inform the user.
2. If a file unrelated to the requested change must be modified, ask for user approval first.

## 8) Implementation Response Requirements

Reference:

- Agent: `.github/agents/frontend-implementation.agent.md`
- Agent: `.github/agents/quality-security.agent.md`

1. When implementing something, always include:
   - Best-practice notes
   - Alternative implementation options
2. Before implementing a request, suggest better alternatives first when applicable.

## 9) Custom Agents and Skills

Default execution policy:

1. Use custom agents and skills as the first source of execution guidance for implementation and review.
2. Apply agents based on task type:
   - Frontend implementation: `.github/agents/frontend-implementation.agent.md`
   - Quality/security review: `.github/agents/quality-security.agent.md`
   - Feature documentation: `.github/agents/feature-docs.agent.md`
3. Apply skills as focused checklists:
   - UI stack: `.github/skills/ui-stack.skill.md`
   - Accessibility and SEO: `.github/skills/a11y-seo.skill.md`
   - Performance and security: `.github/skills/performance-security.skill.md`
   - Documentation and comments: `.github/skills/docs-comments.skill.md`
   - Approved tooling stack: `.github/skills/tooling-stack.skill.md`
4. If a rule conflicts between files, this instruction file is the source of truth.

<!-- SaaS Starter · product foundation -->
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rect&height=190&color=0:0B1220,50:172033,100:065F46&text=SAAS%20STARTER&fontSize=48&fontColor=F8FAFC&fontAlignY=42&desc=A%20product%20foundation%2C%20not%20another%20pile%20of%20boilerplate.&descSize=14&descColor=A7F3D0&descAlignY=68" width="100%" alt="SaaS Starter — A product foundation, not another pile of boilerplate." />

**A reusable full-stack starting point for building and shipping SaaS products.**

![Next.js](https://img.shields.io/badge/Framework-Next.js-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/UI-React-61DAFB?logo=react&logoColor=222222)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?logo=typescript&logoColor=white)
![Status](https://img.shields.io/badge/Status-First_app_shell-6EE7B7?logo=vercel&logoColor=062B22)
![License](https://img.shields.io/badge/License-MIT-22c55e)

</div>

## Current implementation

This repo now includes a runnable Next.js App Router foundation:

- Strict TypeScript configuration and pinned initial dependencies
- Responsive landing page with semantic navigation and sections
- Small consistent design-token set and dark emerald visual identity
- Visible keyboard focus, reduced-motion support, and mobile layout
- Minimal Next.js config and ESLint setup

Authentication, billing, database, admin, and external provider features are **not implemented yet**.

## Requirements

- Node.js 20.9 or newer
- npm 10+ recommended

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run build
npm start
```

## Project structure

```text
app/
  globals.css  # responsive design tokens and global styling
  layout.tsx   # metadata and document root
  page.tsx     # first starter landing page
next.config.ts
eslint.config.mjs
tsconfig.json
package.json
```

## Design principles

- Product-first structure, not an oversized framework of abstractions
- Security decisions made on server boundaries as capabilities arrive
- Explicit, validated configuration; secrets never committed
- Reusable components only where repeated use justifies them
- Accessible loading, empty, error, and success states as features are added
- Documentation describes verified behavior, not planned integrations

## Roadmap

- [x] Bootstrap Next.js App Router with TypeScript
- [x] Create responsive starter landing page and shared design tokens
- [ ] Add reusable application shell and navigation patterns
- [ ] Choose and integrate validated configuration strategy
- [ ] Add data layer and migrations
- [ ] Implement authentication and protected server-side routes
- [ ] Add role-based access and account settings
- [ ] Integrate billing with signature-verified webhooks
- [ ] Add transactional email, tests, Docker, CI, and deployment docs

## Security checklist before deployment

Review server-side authorization, session configuration, secret handling, rate limits, webhook signatures and replay behavior, data retention, personal-data logging, dependency updates, and backup/recovery. A starter template alone does not make an application production-ready.

## License

MIT — see [LICENSE](LICENSE).

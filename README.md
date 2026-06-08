<div align="center">

# ⚡ ContentAI — AI Content Automation Engine

**Plan, create, schedule, and optimize AI-powered content from a single workspace.**

A production-minded SaaS dashboard for founder-led and agency content teams — inspired by Jasper AI, Taplio, and Hypefury.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animation-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Recharts](https://img.shields.io/badge/Recharts-Data_Viz-22B5BF)](https://recharts.org)
[![Zustand](https://img.shields.io/badge/Zustand-State-443E38)](https://github.com/pmndrs/zustand)
[![License](https://img.shields.io/badge/License-MIT-22c55e)](#license)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-7c3aed)](#contributing)

### 🎥 [Watch the Live Demo on Loom →](https://www.loom.com/share/15785c3b31ff4cb8a1efe4ce2c239885)

</div>

---

> ### 📌 Project Status & Honesty Note
> This repository ships a **fully functional frontend application** — an 11-module SaaS dashboard with live charts, animations, and a complete design system. The **AI engine, backend services, database, and third-party integrations are part of the product roadmap** and are documented below as the architecture they are being built toward.
>
> Every section is tagged so reviewers know exactly what is shipped today vs. on the roadmap:
>
> | Tag | Meaning |
> |-----|---------|
> | ✅ **Built** | Implemented and running in this repository today |
> | 🔜 **Planned** | On the product roadmap |
>
> This transparency is deliberate — it reflects how a senior engineer scopes an MVP and communicates a credible path to production.

---

## 📸 Screenshots

> 🎥 Prefer a walkthrough? **[Watch the live demo on Loom →](https://www.loom.com/share/15785c3b31ff4cb8a1efe4ce2c239885)**

<table>
  <tr>
    <td width="50%" align="center">
      <img src="src/pics/Screenshot%202026-06-08%20234227.png" alt="ContentAI Dashboard — KPIs, content queue, and AI recommendations" width="100%"/>
      <br/><sub><b>Dashboard</b> — KPI cards, today's content queue, and AI recommendations</sub>
    </td>
    <td width="50%" align="center">
      <img src="src/pics/Screenshot%202026-06-08%20234242.png" alt="AI Writer studio — generation controls and scored output" width="100%"/>
      <br/><sub><b>AI Writer</b> — generation controls with a live editor and quality scores</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="src/pics/Screenshot%202026-06-08%20234303.png" alt="Content Library — central content table with repurpose action" width="100%"/>
      <br/><sub><b>Content Library</b> — central content store with a repurpose action</sub>
    </td>
    <td width="50%" align="center">
      <img src="src/pics/Screenshot%202026-06-08%20234322.png" alt="Analytics — KPI cards and engagement charts" width="100%"/>
      <br/><sub><b>Analytics</b> — KPI cards with engagement-over-time and engagement-rate charts</sub>
    </td>
  </tr>
</table>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Architecture](#-architecture)
- [Technology Stack](#-technology-stack)
- [System Design](#-system-design)
- [Data Models & Database Schema](#-data-models--database-schema)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Key Workflows](#-key-workflows)
- [Screens & Modules](#-screens--modules)
- [Security](#-security)
- [Performance Optimizations](#-performance-optimizations)
- [Scalability](#-scalability)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Local Development](#-local-development)
- [Deployment](#-deployment)
- [Future Enhancements](#-future-enhancements)
- [Why This Project Stands Out](#-why-this-project-stands-out)

---

## 🎯 Overview

### The Problem

Modern founders, marketers, and agencies are expected to publish high-quality content **consistently, across multiple platforms, in a single consistent brand voice** — LinkedIn, X/Twitter, newsletters, blogs. In practice this means juggling five disconnected tools: a writing assistant, a scheduler, a calendar, an analytics dashboard, and a brand-guidelines doc. Context is lost between every hop, output quality drifts, and "posting consistently" quietly becomes a full-time job.

### The Solution

**ContentAI** collapses that entire stack into one workspace. It is an **AI Content Automation Engine** that turns a single idea into platform-ready assets, schedules them on the optimal day, keeps every piece on-brand, and reports on what actually moved the needle — all from one screen.

### Business Value

| Outcome | Impact |
|---------|--------|
| ⏱️ **Time saved** | One idea → seven platform-ready assets, eliminating tool-switching overhead |
| 📈 **Engagement** | Built-in recommendations surface the best topics and posting windows |
| 🎙️ **Brand consistency** | A reusable Brand Voice profile keeps every output on-message |
| 👥 **Team leverage** | Role-based workspace lets editors, viewers, and admins collaborate on one queue |
| 💳 **Predictable cost** | Credit-based usage model makes AI spend transparent and plannable |

### Target Users

- **Founder-led B2B SaaS teams** building a content engine without a full marketing department
- **Boutique content & growth agencies** managing multiple client brands and calendars
- **Solo creators & ghostwriters** who need volume without losing voice
- **Marketing leads (CTO / CMO-adjacent)** who want measurable output, not vanity activity

### Key Differentiators

1. **Single-workspace philosophy** — writing, scheduling, calendar, analytics, and brand voice in one place, not five tabs.
2. **Brand Voice as a first-class object** — a configurable profile (preferred tone, banned phrases, sentence style) that conditions every generation.
3. **Repurpose-first workflow** — content is designed to flow from one strong idea into many platform-specific variations.
4. **Insight-driven scheduling** — recommendations ("best window is Thursday ~10 AM") are baked into the dashboard, not bolted on.
5. **Credit-metered AI** — usage is visible and budgetable from the sidebar, the way modern AI products price.

---

## ✨ Features

### Core Features

| Feature | Status | Description |
|---------|:------:|-------------|
| **Unified Dashboard** | ✅ Built | At-a-glance KPIs, today's content queue, and AI recommendations |
| **AI Writer Studio** | ✅ Built | Type / topic / audience / tone controls with a live editor and quality scoring |
| **Content Calendar** | ✅ Built | Week/Month layout mapping scheduled posts across the 7-day grid |
| **Campaign Manager** | ✅ Built | Multi-platform campaigns with progress tracking and status badges |
| **Content Library** | ✅ Built | Central store of all content with repurpose actions |
| **Template Gallery** | ✅ Built | Eight proven content frameworks (contrarian, before/after, threads, case studies…) |
| **Responsive Shell** | ✅ Built | Fixed sidebar + collapsible mobile drawer, fluid down to mobile |

### Advanced Features

| Feature | Status | Description |
|---------|:------:|-------------|
| **Brand Voice Engine** | ✅ Built (UI) / 🔜 Analysis | Brand profile + voice rules (preferred, banned, sentence style) |
| **Quality Scoring** | ✅ Built (UI) | Clarity / Engagement / Readability / Brand-Match scores per generation |
| **Repurposing Engine** | 🔜 Planned | One asset → multi-platform variations (LinkedIn → 7-part X thread) |
| **Smart Scheduling** | 🔜 Planned | Recommends optimal posting windows from historical engagement |
| **Credit Metering** | ✅ Built (UI) | AI credit budget + upgrade path surfaced in the sidebar |

### AI Features

| Feature | Status | Description |
|---------|:------:|-------------|
| **Multi-format Generation** | 🔜 Planned | LinkedIn Post, X Thread, Newsletter, Blog Intro from one topic |
| **Tone Conditioning** | ✅ Built (UI) | Selectable tones (Insightful, Bold & viral, Professional) |
| **Inline Refinement** | ✅ Built (UI) | "Improve Hook" / "Make Shorter" one-click rewrite actions |
| **Brand-aware Output** | 🔜 Planned | Generations conditioned on the saved Brand Voice profile |
| **LLM Orchestration** | 🔜 Planned | Claude / GPT provider layer behind a unified generation API |

> **Today:** the AI Writer is a complete, interactive studio UI with deterministic output for demos.
> **Next:** wire the generation API to an LLM provider (Anthropic Claude recommended for brand-voice fidelity).

### Admin Features

| Feature | Status | Description |
|---------|:------:|-------------|
| **Team Workspace** | ✅ Built (UI) | Member list with roles (Admin / Editor / Viewer) and status |
| **Member Invitations** | ✅ Built (UI) / 🔜 Email | Invite flow with pending/active states |
| **Workspace Settings** | ✅ Built (UI) | Profile, email, timezone, default platform |
| **Role-Based Access** | 🔜 Planned | Permission gating per role across modules |

### Analytics Features

| Feature | Status | Description |
|---------|:------:|-------------|
| **KPI Cards** | ✅ Built | Impressions, Engagement Rate, Follower Growth, CTR |
| **Engagement-over-time** | ✅ Built | Recharts area chart of impressions across the week |
| **Engagement-rate Chart** | ✅ Built | Recharts bar chart of daily engagement rate |
| **Per-post Engagement** | ✅ Built (UI) | Engagement score attached to each content item |
| **Recommendation Engine** | 🔜 Planned | Topic + timing insights derived from real metrics |

### Security Features

| Feature | Status | Description |
|---------|:------:|-------------|
| **Secret hygiene** | ✅ Built | `.env*` files git-ignored; no secrets committed |
| **Authentication** | 🔜 Planned | Session / JWT auth at the API boundary |
| **Authorization** | 🔜 Planned | Role-based access control (RBAC) for workspace actions |
| **Input validation** | 🔜 Planned | Schema validation on all write endpoints |
| **Encrypted integration tokens** | 🔜 Planned | Per-workspace OAuth tokens encrypted at rest |

---

## 🏛️ Architecture

### High-Level

ContentAI is built as a **client-rendered single-page application (SPA)** today, designed to evolve into a **three-tier architecture** (SPA → API → data) without re-architecting the frontend. The UI is intentionally decoupled from data sources via plain data objects, so swapping mock fixtures for live API calls is a localized change.

```
┌──────────────────────────────────────────────────────────────┐
│                         CLIENT (SPA)                          │
│  React 18 · Vite · Framer Motion · Recharts · Lucide Icons    │
│  ┌────────────┐   ┌──────────────────────────────────────┐    │
│  │  Sidebar   │   │  Page Router (state-driven switch)    │    │
│  │ Navigation │──▶│  Dashboard · AI Writer · Calendar ... │    │
│  └────────────┘   └──────────────────────────────────────┘    │
└───────────────────────────────┬──────────────────────────────┘
                                 │  (🔜 planned)  fetch / SDK
┌───────────────────────────────▼──────────────────────────────┐
│                       API LAYER  🔜                            │
│   REST/RPC · Auth middleware · Validation · Rate limiting      │
└───────────────────────────────┬──────────────────────────────┘
┌───────────────────────────────▼──────────────────────────────┐
│                   BUSINESS / SERVICE LAYER  🔜                 │
│  Generation · Scheduling · Brand-voice · Analytics · Billing   │
│  Background jobs (publish queue, metric sync)                  │
└───────────────────────────────┬──────────────────────────────┘
┌───────────────────────────────▼──────────────────────────────┐
│                   DATA LAYER  🔜                               │
│  PostgreSQL (relational) · Redis (cache/queue) · LLM provider  │
└──────────────────────────────────────────────────────────────┘
```

### Frontend Architecture ✅

- **Component model:** A single composition root (`App`) holds two pieces of UI state — the active `page` and the mobile drawer `open` flag — and routes to one of 11 page components via a declarative `page → component` map. This is a deliberately simple, dependency-free router suited to a focused dashboard.
- **Presentational primitives:** Reusable `Card` (animated via Framer Motion), `Badge` (status-driven CSS class derivation), `Table`, `Header`, and `Sidebar` components keep pages thin.
- **Design system:** A single hand-authored stylesheet defines tokens (color, radius, shadow, spacing), a 280px fixed sidebar, gradient brand accents, and a full responsive breakpoint at 1000px that converts the layout to a mobile drawer + single-column grid.

### Backend Architecture 🔜

The planned backend follows a **layered service architecture**: thin HTTP controllers delegate to domain services (Generation, Scheduling, BrandVoice, Analytics, Billing), which own business rules and talk to repositories. Long-running work (publishing, metric ingestion, LLM calls) runs on a background queue so request latency stays low.

### Database Architecture 🔜

A **normalized relational core** (PostgreSQL) for transactional entities (workspaces, users, content, campaigns), with **Redis** for caching hot reads, session storage, and the job queue. Time-series engagement metrics are stored append-only for efficient analytics rollups. See [Data Models & Database Schema](#-data-models--database-schema).

### Service Layer Architecture 🔜

Each service exposes a narrow interface and is independently testable:

| Service | Responsibility |
|---------|----------------|
| **GenerationService** | Builds prompts from topic + audience + tone + brand voice, calls the LLM, scores output |
| **SchedulingService** | Slots content into the calendar; computes optimal windows from history |
| **BrandVoiceService** | Stores/applies brand rules; computes brand-match scores |
| **PublishingService** | Pushes scheduled content to connected platforms via integration adapters |
| **AnalyticsService** | Ingests platform metrics; aggregates KPIs and recommendations |
| **BillingService** | Tracks AI credit consumption; enforces plan limits |

---

## 🧰 Technology Stack

| Layer | Technology | Status | Notes |
|-------|-----------|:------:|-------|
| **Frontend** | React 18, JSX | ✅ | Component-driven SPA |
| **Build Tool** | Vite | ✅ | Lightning-fast dev server + optimized production builds |
| **Animation** | Framer Motion | ✅ | Mount/enter transitions on cards |
| **Data Viz** | Recharts | ✅ | Area + bar charts for analytics |
| **Icons** | Lucide React | ✅ | Consistent, tree-shakeable icon set |
| **State Management** | React local state + Zustand | ✅ / 🔜 | `useState` today; Zustand wired in for global state |
| **Date Handling** | date-fns | 🔜 | Included for calendar/scheduling logic |
| **Styling** | Hand-authored CSS + design tokens | ✅ | No framework bloat; Inter type system |
| **Backend** | Node.js (Express/Fastify) | 🔜 | Layered service API |
| **Database** | PostgreSQL | 🔜 | Relational core |
| **Cache / Queue** | Redis | 🔜 | Caching, sessions, background jobs |
| **Authentication** | JWT / session-based | 🔜 | At the API boundary |
| **AI Services** | Anthropic Claude / OpenAI | 🔜 | LLM generation provider layer |
| **Integrations** | LinkedIn, X, Mailchimp, Slack, Zapier, Notion | 🔜 | OAuth platform adapters |
| **DevOps** | Vite build, Docker, CI/CD | ✅ / 🔜 | Build pipeline today; containers + CI planned |
| **Monitoring** | Sentry / OpenTelemetry | 🔜 | Error tracking + tracing |
| **Repo tooling** | Node history-backfill script | ✅ | `src/scripts/backfill-history.mjs` |

---

## 🔄 System Design

```
        ┌──────────┐
        │   USER   │   Founder · Marketer · Agency · Admin
        └────┬─────┘
             │  interacts with
             ▼
   ┌───────────────────┐
   │     FRONTEND      │  ✅ React SPA — renders 11 modules, captures intent
   │  (Sidebar router) │     (generate, schedule, edit, invite, analyze)
   └─────────┬─────────┘
             │  HTTPS · JSON  🔜
             ▼
   ┌───────────────────┐
   │     API LAYER     │  🔜 Auth · validation · rate limiting · routing
   └─────────┬─────────┘
             │
             ▼
   ┌───────────────────┐
   │  BUSINESS LOGIC   │  🔜 Generation · Scheduling · BrandVoice ·
   │  (Service layer)  │     Analytics · Billing · Publishing queue
   └─────────┬─────────┘
             │
             ▼
   ┌───────────────────┐
   │     DATABASE      │  🔜 PostgreSQL (truth) + Redis (cache/queue)
   └───────────────────┘
```

**Layer responsibilities**

1. **User** — supplies a topic, picks tone/format, schedules, reviews analytics, manages the team.
2. **Frontend (✅)** — translates intent into structured actions; renders state with optimistic, animated UI. Today it operates on in-memory fixtures; tomorrow the same components consume API responses.
3. **API Layer (🔜)** — the security and validation boundary: authenticates the session, validates payloads, applies rate limits, and routes to services.
4. **Business Logic (🔜)** — where the product lives: prompt construction, brand-voice conditioning, optimal-window computation, credit accounting, and platform publishing.
5. **Database (🔜)** — PostgreSQL as the system of record; Redis for low-latency reads, sessions, and the asynchronous job queue.

---

## 🗄️ Data Models & Database Schema

The frontend already operates on **well-defined domain objects** — these are the real, code-derived shapes that map directly to the planned schema.

### Current domain objects (✅ in code)

```ts
// Content item (posts[])
Post {
  platform: 'LinkedIn' | 'X/Twitter' | 'Newsletter'
  title: string
  status: 'Draft' | 'Review' | 'Scheduled' | 'Published'
  time: string          // scheduled time / relative label
  owner: string         // team member
  engagement: number    // 0–100 score
}

// Campaign (campaigns[])
Campaign {
  name: string
  platforms: string     // e.g. "LinkedIn, X"
  posts: number
  progress: number      // 0–100 %
  status: 'Active' | 'Scheduled' | 'Draft'
}

// Analytics point (analytics[])
AnalyticsPoint { day: string; impressions: number; engagement: number }

// Template (templates[])  ·  TeamMember  ·  BrandVoice profile
```

### Planned relational schema (🔜)

```
┌────────────────┐        ┌────────────────┐        ┌────────────────┐
│   WORKSPACE    │1──────*│      USER      │*──────1│      ROLE      │
│ id, name, plan │        │ id, name,email │        │ admin/editor/  │
│ tz, credits    │        │ workspace_id   │        │ viewer         │
└───────┬────────┘        └───────┬────────┘        └────────────────┘
        │1                        │
        │*                        │ owns
┌───────▼────────┐        ┌───────▼────────┐        ┌────────────────┐
│    CAMPAIGN    │1──────*│    CONTENT     │*──────1│  BRAND_VOICE   │
│ id, name,      │        │ id, platform,  │        │ id, name, tone,│
│ status,progress│        │ title, body,   │        │ preferred[],   │
│ workspace_id   │        │ status, time,  │        │ banned[]       │
└────────────────┘        │ owner_id,      │        └────────────────┘
                          │ engagement     │
                          └───────┬────────┘
                                  │1
                                  │*
                          ┌───────▼────────┐        ┌────────────────┐
                          │ ANALYTICS_EVENT│        │  INTEGRATION   │
                          │ content_id,    │        │ id, provider,  │
                          │ day, impressions│       │ status, token, │
                          │ engagement,ctr │        │ workspace_id   │
                          └────────────────┘        └────────────────┘
```

**Key relationships**

- A **Workspace** has many **Users**, **Campaigns**, **Content**, **Integrations**, and a **credit balance**.
- A **User** belongs to a Workspace and holds a **Role** (Admin / Editor / Viewer).
- A **Campaign** groups many **Content** items; each **Content** item belongs to one owner and accumulates **Analytics Events**.
- A **Brand Voice** profile conditions generation for all content in a workspace.
- **Integrations** store per-provider OAuth connection state and (encrypted) tokens.

---

## 📡 API Documentation

> 🔜 **Planned** — the REST surface below is the contract the frontend is built to consume. The shapes mirror the data models already in code.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/login` | Authenticate and issue a session/JWT |
| `POST` | `/api/auth/logout` | Invalidate the current session |
| `GET`  | `/api/dashboard` | KPI summary, today's queue, recommendations |
| `POST` | `/api/content/generate` | Generate content from `{ type, topic, audience, tone }` |
| `GET`  | `/api/content` | List content (filter by status/platform/campaign) |
| `POST` | `/api/content` | Create a draft |
| `PATCH`| `/api/content/:id` | Update / reschedule / change status |
| `POST` | `/api/content/:id/repurpose` | Spin one asset into platform variations |
| `GET`  | `/api/calendar?view=week\|month` | Scheduled content for the calendar grid |
| `GET`  | `/api/campaigns` · `POST /api/campaigns` | List / create campaigns |
| `GET`  | `/api/templates` | List content templates |
| `GET`  | `/api/brand-voice` · `PUT /api/brand-voice` | Read / update brand profile |
| `POST` | `/api/brand-voice/analyze` | Derive voice rules from sample content |
| `GET`  | `/api/analytics?range=7d` | KPIs + time-series for charts |
| `GET`  | `/api/team` · `POST /api/team/invite` | List members / invite |
| `GET`  | `/api/integrations` · `POST /api/integrations/:provider/connect` | List / connect platforms |
| `GET`  | `/api/settings` · `PUT /api/settings` | Workspace settings |

**Example — generate content**

```http
POST /api/content/generate
Content-Type: application/json
Authorization: Bearer <token>

{ "type": "LinkedIn Post", "topic": "How AI helps founders save time",
  "audience": "B2B SaaS founders", "tone": "Insightful, confident, practical" }
```

```json
{ "id": "ct_01H...", "body": "AI will not replace great marketers...",
  "scores": { "brandMatch": 94, "clarity": 92, "engagement": 86, "readability": 90 },
  "creditsUsed": 1 }
```

---

## 📁 Project Structure

```
ai-content-automation-engine/
├── index.html                  # ✅ App entry — mounts #root, loads the module
├── package.json                # ✅ Scripts + dependencies (React, Vite, Recharts…)
├── package-lock.json           # ✅ Deterministic dependency lockfile
├── .gitignore                  # ✅ Ignores node_modules, dist, .env*
├── README.md                   # ✅ This document
└── src/
    ├── main.jsx                # ✅ Application root — all 11 modules + router + UI primitives
    ├── styles.css              # ✅ Complete design system (tokens, layout, responsive)
    └── scripts/
        └── backfill-history.mjs# ✅ Node utility for repository history management
```

**Responsibilities**

- **`index.html`** — minimal shell; mounts the React tree at `#root`.
- **`src/main.jsx`** — the heart of the app: navigation config, mock domain data, reusable primitives (`Card`, `Badge`, `Table`, `Sidebar`, `Header`), the 11 page components, and the `App` composition root with state-driven routing.
- **`src/styles.css`** — a single, framework-free stylesheet implementing the full design language and the mobile breakpoint.
- **`src/scripts/backfill-history.mjs`** — a standalone Node CLI for managing repository commit history (git init/remote setup, grouped commits, branch activity, optional push), driven by flags like `--start`, `--branches`, and `--push`.

> 🔜 **Planned structure** introduces `src/components/`, `src/pages/`, `src/store/` (Zustand), `src/api/`, and a separate `server/` service tier as the app grows.

---

## 🧭 Key Workflows

### Authentication Flow 🔜
```
User → Login form → POST /api/auth/login → verify credentials
     → issue JWT/session → store token → hydrate workspace → render Dashboard
```
RBAC middleware then gates each subsequent request by the user's role.

### Main Business Workflow — Idea → Published ✅ UI / 🔜 wiring
```
1. AI Writer: enter topic + audience + tone + format
2. Generate → (🔜 LLM) draft + quality scores (clarity, engagement, readability, brand-match)
3. Refine inline (Improve Hook / Make Shorter)
4. Schedule → lands on the Content Calendar
5. (🔜) Publishing queue pushes to the connected platform at the chosen time
6. Analytics ingests engagement → feeds tomorrow's recommendations
```

### Data Processing Workflow 🔜
```
Platform webhooks/poll → AnalyticsService normalizes metrics
     → append to ANALYTICS_EVENT → nightly rollup → KPI cards + charts + recommendations
```

### Admin Workflow ✅ UI
```
Admin → Team → Invite Member (role) → pending → active
Admin → Settings → workspace profile, timezone, default platform
Admin → Integrations → connect/manage platform connections
```

### AI Workflow ✅ UI / 🔜 engine
```
Topic + Brand Voice profile → GenerationService builds a conditioned prompt
     → LLM (Claude/GPT) → post-process + score → return draft + creditsUsed
```

---

## 🖥️ Screens & Modules

| # | Module | Status | What it does |
|---|--------|:------:|--------------|
| 1 | **Dashboard** | ✅ | KPI cards (Scheduled, Drafts, Growth, Credits), today's content queue table, AI recommendations panel |
| 2 | **AI Writer** | ✅ | Generation controls (type/topic/audience/tone) + live editor with quality scores and refine actions |
| 3 | **Calendar** | ✅ | 7-day grid mapping scheduled posts; Week/Month toggle |
| 4 | **Campaigns** | ✅ | Campaign cards with platform mix, post count, progress bar, status |
| 5 | **Library** | ✅ | Central content table with a Repurpose action |
| 6 | **Templates** | ✅ | Gallery of 8 proven content frameworks |
| 7 | **Brand Voice** | ✅ | Brand profile form + voice rules (preferred / banned / sentence style) |
| 8 | **Analytics** | ✅ | KPI cards + Recharts area & bar charts |
| 9 | **Team** | ✅ | Member list with roles and invite/active status |
| 10 | **Integrations** | ✅ | 8 platform cards (LinkedIn, X, Instagram, Mailchimp, ConvertKit, Notion, Slack, Zapier) with connect/manage |
| 11 | **Settings** | ✅ | Workspace profile, email, timezone, default platform |

Every module is responsive: above 1000px it uses a fixed sidebar + multi-column grids; below it, the sidebar becomes a slide-in drawer and grids collapse to a single column.

---

## 🔐 Security

| Concern | Status | Approach |
|---------|:------:|----------|
| **Secret management** | ✅ | `.env`, `.env.local`, and logs are git-ignored; nothing sensitive committed |
| **Authentication** | 🔜 | JWT/session auth issued and verified at the API boundary |
| **Authorization** | 🔜 | Role-based access control (Admin / Editor / Viewer) enforced server-side |
| **Input validation** | 🔜 | Schema validation (e.g. Zod) on every write endpoint; reject-by-default |
| **Data protection** | 🔜 | TLS in transit; integration OAuth tokens encrypted at rest |
| **Secure API design** | 🔜 | Rate limiting, CORS allow-list, parameterized queries, no secrets in client bundle |
| **Dependency hygiene** | ✅ | Lockfile-pinned installs for reproducible builds |

---

## ⚡ Performance Optimizations

| Technique | Status | Detail |
|-----------|:------:|--------|
| **Vite build pipeline** | ✅ | ESBuild-powered dev + Rollup production bundling, tree-shaking |
| **Tree-shakeable icons** | ✅ | Lucide imports only the icons actually used |
| **Responsive charts** | ✅ | `ResponsiveContainer` avoids layout thrash on resize |
| **Lightweight styling** | ✅ | Hand-authored CSS — no runtime CSS-in-JS cost |
| **Code splitting** | 🔜 | Route-level lazy loading as modules move to `src/pages/` |
| **Caching** | 🔜 | Redis for hot reads; HTTP cache headers on static analytics |
| **Query optimization** | 🔜 | Indexed lookups + paginated content lists |
| **Background jobs** | 🔜 | Publishing + metric ingestion off the request path |
| **Async processing** | 🔜 | LLM calls queued; UI stays responsive with optimistic updates |

---

## 📈 Scalability

The frontend is stateless and CDN-cacheable; scale lives in the planned service tier.

| Stage | Architecture |
|-------|--------------|
| **~10,000 users** | Single API instance + managed PostgreSQL + Redis cache. Static SPA served from a CDN. Background worker for publishing. |
| **~100,000 users** | Horizontally scaled stateless API behind a load balancer, read replicas for analytics, Redis-backed queue with multiple workers, per-workspace rate limits, LLM request batching + caching. |
| **Enterprise** | Multi-region deployment, tenant isolation, autoscaling worker pools, event-driven analytics pipeline, SSO/SAML, audit logging, and SLA-backed observability (tracing + alerting). |

Because the UI consumes plain data contracts, none of this requires rewriting the frontend — only swapping the data source from fixtures to API.

---

## 🚀 Installation

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Clone
git clone https://github.com/hasnatmoham-ux/Ai-Content-automation.git
cd Ai-Content-automation

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Vite serves on `http://localhost:5173` (bound to `0.0.0.0` for LAN/device testing).

---

## 🔑 Environment Variables

No environment variables are required to run the frontend today. The table below documents the variables the planned service tier will consume (`.env*` is already git-ignored).

| Variable | Status | Description |
|----------|:------:|-------------|
| `VITE_API_BASE_URL` | 🔜 | Base URL the SPA uses for API calls |
| `DATABASE_URL` | 🔜 | PostgreSQL connection string |
| `REDIS_URL` | 🔜 | Redis connection for cache/queue/sessions |
| `JWT_SECRET` | 🔜 | Secret for signing auth tokens |
| `ANTHROPIC_API_KEY` | 🔜 | LLM provider key for content generation |
| `OPENAI_API_KEY` | 🔜 | Optional alternate LLM provider |
| `LINKEDIN_CLIENT_ID` / `_SECRET` | 🔜 | OAuth credentials for LinkedIn publishing |
| `X_CLIENT_ID` / `_SECRET` | 🔜 | OAuth credentials for X/Twitter |
| `SENTRY_DSN` | 🔜 | Error monitoring endpoint |

---

## 🛠️ Local Development

| Task | Command |
|------|---------|
| **Install** | `npm install` |
| **Development** | `npm run dev` |
| **Build** | `npm run build` |
| **Preview production build** | `npm run preview` |
| **Testing** 🔜 | `npm test` *(Vitest + React Testing Library — planned)* |

---

## ☁️ Deployment

The frontend is a static bundle and deploys anywhere that serves static files.

```bash
npm run build      # outputs an optimized bundle to dist/
npm run preview    # serve the production build locally to verify
```

**Recommended targets:** Vercel, Netlify, Cloudflare Pages, or any CDN/S3 + CloudFront setup.

**Planned full-stack deployment 🔜:** containerize the API (Docker), run on a managed platform (Railway / Render / Fly.io / ECS), attach managed PostgreSQL + Redis, and wire CI/CD (GitHub Actions) to build, test, and deploy on push to `main`.

---

## 🗺️ Future Enhancements

Enterprise-grade roadmap, in priority order:

1. **Live LLM generation** — connect the AI Writer to Anthropic Claude with brand-voice-conditioned prompts and streaming output.
2. **Persistent backend & database** — Node/Express API + PostgreSQL implementing the documented schema and endpoints.
3. **Real authentication & RBAC** — JWT/session auth with Admin/Editor/Viewer permissions across every module.
4. **Platform publishing** — OAuth integrations that actually post to LinkedIn, X, Mailchimp, and more on schedule.
5. **Repurposing engine** — one approved asset automatically fanned into platform-specific variants.
6. **Smart scheduling** — optimal-window recommendations computed from each workspace's real engagement history.
7. **Real analytics pipeline** — metric ingestion, nightly rollups, and data-driven recommendations.
8. **Approval workflows** — multi-step review/approval with comments before publish.
9. **Billing & credits** — Stripe-backed plans with enforced AI credit metering.
10. **Observability & compliance** — Sentry + OpenTelemetry tracing, audit logs, SSO/SAML for enterprise.

---

## 🌟 Why This Project Stands Out

- **Product thinking, not just code.** The app models a real, well-scoped SaaS — workspaces, credits, brand voice, campaigns, role-based teams — the way an actual product manager and engineer would carve it up.
- **Clean, scalable frontend architecture.** Reusable presentational primitives, a declarative router, and a decoupled data layer mean the UI can swap mock fixtures for a live API without a rewrite.
- **A complete, hand-built design system.** Design tokens, gradient brand language, accessible status semantics, and a genuine responsive strategy — authored in plain CSS, with zero framework bloat.
- **Honest, senior-level scoping.** Every capability is clearly labeled Built vs. Planned. That transparency is exactly how experienced engineers de-risk a roadmap and earn technical trust — far more credible than a wall of unverifiable claims.
- **A documented path to production.** The schema, API surface, service layers, security model, and scaling plan show the engineer can see past the MVP to a system that serves enterprise load.

This is the work of someone who can **ship a polished product surface today and articulate the credible, scalable system it grows into** — precisely the senior judgment that clients, recruiters, and CTOs are hiring for.

---

## 🤝 Contributing

Contributions are welcome. Fork the repo, create a feature branch, and open a pull request with a clear description.

## 📄 License

Released under the **MIT License**.

---

<div align="center">

**Built by Mohammad Hasnat** · Frontend shipped, full-stack on the roadmap.

</div>

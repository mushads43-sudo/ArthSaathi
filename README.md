# ArthSaathi — अर्थसाथी

> **India's Adaptive Financial Empowerment Operating System**

**समझो · सुरक्षित रहो · समृद्ध बनो**  
*Understand · Stay Safe · Prosper*

Built for the **Nomura Hackathon 2025 — Financial Inclusion Track**

---

## What Is ArthSaathi?

ArthSaathi is a multilingual, voice-first, multi-agent AI fintech platform designed to bring financial empowerment to every Indian — regardless of language, literacy level, or income.

**The Problem:**
- 40 Crore+ Indians are unbanked or underserved
- ₹1.2 Lakh Crore lost to financial fraud annually
- 85% of eligible Indians miss government scheme benefits
- Financial tools only exist in English

**Our Solution:** A 7-agent AI platform that speaks your language, protects your money, finds your entitlements, and guides you to prosperity.

---

## Live Demo

| Page | Description |
|------|-------------|
| `/` | Landing page with animated agent orbit |
| `/onboarding` | 7-step profile wizard |
| `/dashboard` | Personalized financial dashboard |
| `/agents` | AI Agent Hub (all 7 agents) |
| `/voice` | VAANI voice assistant |
| `/chat` | Multi-agent chat interface |
| `/fraud` | RAKSHAK fraud scanner |
| `/schemes` | DISHA government schemes |
| `/savings` | NIDHI savings planner |
| `/academy` | SAATHI financial literacy |
| `/investment` | SETU investment guide |
| `/farmer` | KRISHI farmer finance |
| `/impact` | Platform impact dashboard |
| `/architecture` | Multi-agent architecture |
| `/pitch` | **Hackathon pitch deck (9 slides)** |

---

## The 7 AI Agents

| Agent | Role | Color |
|-------|------|-------|
| **VAANI** | Voice & Translation — 12 Indian languages | Cyan |
| **RAKSHAK** | Fraud Protection — UPI/SMS/WhatsApp scam detection | Red |
| **NIDHI** | Savings & Budgeting — emergency funds, goals | Green |
| **KRISHI** | Farmer Finance — crops, subsidies, market prices | Amber |
| **DISHA** | Government Schemes — 500+ scheme eligibility matching | Purple |
| **SAATHI** | Financial Literacy Coach — 2-minute micro-lessons | Teal |
| **SETU** | Investment Guidance — risk profiling, SIP calculator | Violet |

All agents are orchestrated by **LangGraph** for multi-agent coordination.

---

## Tech Stack

### Frontend (ArthSaathi Web App)
| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript |
| Build | Vite 7 |
| Routing | Wouter |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Charts | Recharts |
| Icons | Lucide React |
| UI Components | Radix UI (shadcn/ui) |
| State | TanStack React Query |

### Backend (API Server)
| Layer | Technology |
|-------|------------|
| Runtime | Node.js 24 |
| Framework | Express 5 |
| Database | PostgreSQL + Drizzle ORM |
| Validation | Zod |
| Logging | Pino |
| Build | esbuild |

### Monorepo
| Tool | Purpose |
|------|---------|
| pnpm workspaces | Package management |
| TypeScript 5.9 | Type safety across all packages |
| Orval | OpenAPI → React Query + Zod codegen |

---

## Project Structure

```
arthsaathi/                          # Monorepo root
├── artifacts/
│   ├── arthsaathi/                  # React frontend (the main app)
│   │   ├── src/
│   │   │   ├── pages/               # 15 page components
│   │   │   │   ├── Landing.tsx          # Hero landing page
│   │   │   │   ├── OnboardingWizard.tsx # 7-step user onboarding
│   │   │   │   ├── Dashboard.tsx        # Financial dashboard
│   │   │   │   ├── AgentHub.tsx         # AI agents overview
│   │   │   │   ├── VoiceAssistant.tsx   # VAANI voice UI
│   │   │   │   ├── ChatInterface.tsx    # Multi-agent chat
│   │   │   │   ├── FraudCenter.tsx      # RAKSHAK fraud scanner
│   │   │   │   ├── SchemesCenter.tsx    # DISHA govt schemes
│   │   │   │   ├── SavingsPlanner.tsx   # NIDHI savings planner
│   │   │   │   ├── Academy.tsx          # SAATHI literacy app
│   │   │   │   ├── InvestmentGuide.tsx  # SETU investment guide
│   │   │   │   ├── FarmerCenter.tsx     # KRISHI farmer finance
│   │   │   │   ├── ImpactDashboard.tsx  # Platform metrics
│   │   │   │   ├── Architecture.tsx     # System architecture
│   │   │   │   └── Pitch.tsx            # Hackathon pitch deck
│   │   │   ├── components/
│   │   │   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   │   │   ├── CircularProgress.tsx # SVG progress ring
│   │   │   │   └── ui/                  # shadcn/ui components
│   │   │   ├── App.tsx                  # Router + layout
│   │   │   ├── main.tsx                 # Entry point
│   │   │   └── index.css                # Dark navy theme + glass CSS
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   └── api-server/                  # Express API server
│       ├── src/
│       │   ├── app.ts
│       │   ├── index.ts
│       │   ├── routes/
│       │   │   ├── health.ts        # GET /api/healthz
│       │   │   └── index.ts
│       │   └── lib/
│       │       └── logger.ts
│       ├── build.mjs
│       ├── tsconfig.json
│       └── package.json
│
├── lib/
│   ├── api-spec/                    # OpenAPI contract (source of truth)
│   │   └── openapi.yaml
│   ├── api-zod/                     # Generated Zod schemas
│   ├── api-client-react/            # Generated React Query hooks
│   └── db/                          # Drizzle ORM schema + client
│       └── src/schema/
│
├── scripts/                         # Shared utility scripts
├── package.json                     # Root workspace orchestration
├── pnpm-workspace.yaml              # Workspace + catalog pins
├── tsconfig.base.json               # Shared TypeScript config
└── tsconfig.json                    # Solution file (libs only)
```

---

## Design System

| Token | Value |
|-------|-------|
| Primary Background | `#060B3D` (deep navy) |
| Accent Cyan | `#00D4FF` |
| Accent Purple | `#7C4DFF` |
| Success Green | `#00E676` |
| Danger Red | `#FF5252` |
| Warning Amber | `#FFC107` |
| Font | Poppins (Google Fonts) |
| Card Style | `bg-white/5 backdrop-blur-lg border border-white/10` (glassmorphism) |

---

## Getting Started

### Prerequisites

- **Node.js 24+** — [Download](https://nodejs.org/)
- **pnpm 9+** — `npm install -g pnpm`
- **PostgreSQL** (only needed if running the API server with real DB)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/arthsaathi.git
cd arthsaathi
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set environment variables

Create a `.env` file in the repo root (for API server only):

```env
DATABASE_URL=postgresql://user:password@localhost:5432/arthsaathi
SESSION_SECRET=your-secret-here
```

> **Note:** The ArthSaathi frontend runs entirely on mock data — **no database or backend needed** for the full demo experience.

### 4. Run the frontend (standalone demo)

```bash
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/arthsaathi run dev
```

Open **http://localhost:5173** in your browser.

### 5. Run everything (frontend + API server)

```bash
# Terminal 1 — Frontend
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/arthsaathi run dev

# Terminal 2 — API Server
PORT=8080 pnpm --filter @workspace/api-server run dev
```

---

## Build for Production

```bash
# Build all packages
pnpm run build

# Or build just the frontend
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/arthsaathi run build
# Output: artifacts/arthsaathi/dist/public/
```

---

## Code Generation

The API contract is defined in `lib/api-spec/openapi.yaml`. After changing the spec:

```bash
# Regenerate React Query hooks + Zod schemas
pnpm --filter @workspace/api-spec run codegen
```

## Type Checking

```bash
# Full typecheck across all packages
pnpm run typecheck

# Just the frontend
pnpm --filter @workspace/arthsaathi run typecheck
```

## Database (if using API server)

```bash
# Push schema changes to your database
pnpm --filter @workspace/db run push
```

---

## Key Features Walkthrough

### 🎤 VAANI — Voice Assistant (`/voice`)
Speak in Hindi, Tamil, Marathi or 9 other languages. Real-time multi-agent response showing fraud risk, affordability analysis, and government scheme alternatives.

### 🛡️ RAKSHAK — Fraud Center (`/fraud`)
Paste any SMS, WhatsApp message, or URL. Get an instant risk score with red flag breakdown and recommended actions.

### 🧭 DISHA — Scheme Discovery (`/schemes`)
Browse 500+ government schemes with automatic eligibility matching based on your profile. Click any scheme for full eligibility criteria, required documents, and direct apply link.

### 🐷 NIDHI — Savings Planner (`/savings`)
Visual budget breakdown, savings trend chart, emergency fund tracker, and NIDHI AI recommendations to improve your savings rate.

### 📚 SAATHI Academy (`/academy`)
8 financial literacy courses with XP gamification. 2-minute micro-lessons with audio-first design for low-literacy users.

### 📈 SETU — Investment Guide (`/investment`)
Risk profile selector (Conservative / Moderate / Aggressive), portfolio allocation donut chart, and an interactive SIP calculator projecting wealth over 5, 10, and 20 years.

### 🌾 KRISHI Farmer Center (`/farmer`)
Seasonal crop calendar, active crop tracking, live APMC market prices, agricultural loan comparison, and government subsidy status.

### 🎭 Pitch Deck (`/pitch`)
9 animated slides covering Problem → Solution → Agents → How It Works → Impact → Technology → Market → CTA. Navigate with arrow keys or click the dots.

---

## Environment Variables Reference

| Variable | Required | Where | Description |
|----------|----------|-------|-------------|
| `PORT` | ✅ | Frontend + API | Port to run the service on |
| `BASE_PATH` | ✅ | Frontend only | URL base path (use `/` for root) |
| `DATABASE_URL` | API only | API server | PostgreSQL connection string |
| `SESSION_SECRET` | API only | API server | Express session secret |
| `NODE_ENV` | Auto-set | API server | `development` or `production` |

---

## Hackathon Context

**Event:** Nomura Hackathon 2025  
**Track:** Financial Inclusion  
**Tagline:** समझो · सुरक्षित रहो · समृद्ध बनो  

**Key differentiators:**
1. **Voice-first** — designed for users with low literacy
2. **Multi-agent AI** — 7 specialists powered by LangGraph orchestration  
3. **Fraud-first** — real-time scam protection built into every interaction
4. **Truly multilingual** — 12 Indian languages including Odia, Punjabi, Urdu
5. **Government-connected** — automated eligibility matching for 500+ schemes

---

## Contributing

This is a hackathon project. PRs welcome for:
- Adding real LangGraph agent connections
- Integrating actual Whisper voice processing
- Connecting to real RBI fraud databases
- Adding more government schemes
- Improving multilingual support

---

## License

MIT License — see `LICENSE` file.

---

## Disclaimer

ArthSaathi is an educational hackathon prototype. It is **not** a SEBI-registered investment advisor. Financial information presented is for educational purposes only. Always consult a qualified financial advisor before making investment decisions.

---

<div align="center">
  <strong>ArthSaathi · अर्थसाथी</strong><br/>
  Built with ❤️ for India's financial inclusion
</div>

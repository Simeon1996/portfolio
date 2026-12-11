---
name: Author's Client Agent Projects
description: Named production agent projects in the portfolio (lib/projects.ts) useful for grounding first-person "I build agents for clients" anecdotes in blog posts
type: reference
---

The portfolio's projects page (`/home/ubuntu/Documents/personal/portfolio/lib/projects.ts`) lists real demo projects the author (persona) built for clients. When a blog post needs a concrete, first-person "here's what I actually build" anecdote or example, these are the grounded, on-disk projects to draw from — confirmed present as of 2026-08-19:

- **Helix** (`ops-agent` key) — "Internal Knowledge & Ops Assistant." Answers company questions by searching Slack, Google Drive, Notion, Confluence, Jira, GitHub, and an SOP library, citing sources. Stack: Next.js, TypeScript, LangChain, Qdrant, OpenAI, PostgreSQL.
- **Warden** (`security-agent` key) — "AI Agent Governance & Audit." A control plane enforcing live guardrails, PII redaction, spend gating, human-approval routing, and a flight-recorder audit log for a fleet of agents. Stack: Next.js, TypeScript, LangGraph, PostgreSQL, Redis.
- **Manila** (`backoffice-agent` key) — "Back-Office Document Agent." Classifies and routes incoming documents (invoices, POs, contracts/NDAs, insurance claims, HR forms) with a confidence score, auto-files clear cases, escalates the rest. Stack: Next.js, TypeScript, LangChain, OpenAI, PostgreSQL, Qdrant.

**Why:** Several posts (e.g. `agentic-ai-why-it-gets-fired`, `bounded-agents-the-pattern-that-works`, and `i-let-an-ai-agent-run-my-job-for-30-days`) use a "senior AI/fullstack engineer who builds production agents for clients" persona and benefit from anecdotes tied to real, checkable project names rather than generic placeholders.
**How to apply:** Before naming a specific project/product in a new post's anecdote, re-grep `lib/projects.ts` to confirm the key/name/description still match (personas and demo copy can change) — don't just trust this list verbatim on a change that will be committed. See [[project_blog_inventory]] for which posts already reference this persona.

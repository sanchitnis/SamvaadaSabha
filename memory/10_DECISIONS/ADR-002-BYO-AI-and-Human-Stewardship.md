---
id: adr-002
title: ADR-002 BYO-AI Workflows and Human Stewardship
type: adr
status: accepted
tags: [adr, ai-native, workflow, governance]
updated: 2026-12-30
---

# ADR-002: BYO-AI Workflows & Human Stewardship

## Context
AI can massively accelerate literature lookup (*Pramana*), steelman drafting (*Purvapaksha*), and multilingual translation, yet coupling the platform to a single proprietary LLM creates lock-in, cost barriers, and hallucination risk.

## Decision
1. Keep core SamvaadaSabha domain logic deterministic and **AI-optional**.
2. **Avoid server-side AI agent API calls in initial stages:** The platform backend will not integrate paid LLM APIs or maintain AI token budgets. Instead, the UI exports 1-click structured prompt templates so contributors use **chatbots from their own personal AI subscriptions** (ChatGPT, Claude, Gemini, local models) as well as GitHub or Google Drive workflows.
3. Accept imported outputs as structured `Samvaada Bundles` into staging queues validated deterministically.
4. Require **human attribution and verification** before imported bundles mutate canonical graph nodes; block unreviewed autonomous bot submissions.

## Consequences
* **Positive:** Zero AI token burn for platform operations, zero vendor lock-in, compatible with rapid external AI improvements, strong human accountability.
* **Trade-off:** Requires clean, human-readable Markdown/YAML & JSON-LD ingestion schemas (`ST-201`) and frictionless copy-paste prompt UX.
* **Related:** [[ADR-004-Zero-Token-Tech-Stack]], [[Agent-Roster-and-Handoffs]], [[Sprint-01-Context]].

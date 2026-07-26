---
title: "Polaris IA"
role: "Founder & Lead Full-Stack Developer"
category: "ai"
stack: ["Next.js 16", "TypeScript", "PostgreSQL", "pgvector"]
liveUrl: "https://polarisia.com.br"
repoUrl: "https://github.com/JeanZorzetti/sofia-ia"
order: 2
cover: "../../../assets/work/polaris-ia.png"
coverAlt: "Polaris IA team view: the Code Factory team with its Polaris Architect, Next.js Engineer and Code Reviewer agents, plus webhook outputs, scheduling and the mission prompt box with run cost and token counts."
summary: "An open-source (MIT) multi-agent orchestration platform: a visual pipeline editor for building teams of AI agents that collaborate, reject, and retry each other's work."
---

Polaris IA is an open-source platform (MIT-licensed) for orchestrating
multiple AI agents on a single task, through a visual pipeline editor
where each step is an agent with its own role and prompt.

It supports three execution strategies — sequential pipelines, parallel
fan-out, and consensus (voting) — plus a **rejection protocol**: an agent
downstream can reject a previous agent's output and trigger a retry,
instead of silently propagating a bad intermediate result. Execution
streams in real time over SSE, with per-agent progress events and full
replay/re-execute from any step. A PostgreSQL + pgvector knowledge base
backs retrieval-augmented context for the agents.

The goal was something more powerful than a single-prompt agent wrapper
like CrewAI, but simpler to reason about than a fully general framework
like AutoGen — a tool built from actually running multi-agent pipelines in
production, not from reading about the pattern.

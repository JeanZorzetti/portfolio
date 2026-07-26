---
title: "Sirius CRM"
role: "Founder & Lead Full-Stack Developer"
category: "saas"
stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL"]
liveUrl: "https://siriuscrm.com.br"
repoUrl: "https://github.com/JeanZorzetti/sirius"
order: 1
cover: "../../../assets/work/sirius-crm.png"
coverAlt: "Sirius CRM sales pipeline: a kanban board with Lead, Prospecting, Qualification, Proposal and Closing stages, plus the AI mode and WhatsApp chat entries in the sidebar. Contact details are blurred."
summary: "A multi-tenant B2B CRM for Brazilian SMEs, with a visual pipeline, automations, and analytics — and an architecture proven reusable enough to fork into a new industry vertical in days."
---

Sirius CRM is a multi-tenant B2B SaaS CRM built for Brazilian small and medium
businesses: a visual sales pipeline, workflow automations, and analytics that
are meant to actually change how a sales team works, not just report on it.

I designed and built the full stack end to end — tenant isolation, the
pipeline and automation engine, and the analytics layer — on Next.js,
Prisma, and PostgreSQL.

**The reuse test.** The strongest proof of the architecture isn't the CRM
itself, it's what happened after: I forked the same multi-tenant core into
**Estetia**, a version purpose-built for aesthetics clinics, in days rather
than months. Tenant isolation, the pipeline engine, and the automation
layer didn't need to change — only the vertical-specific data model and
UI did. That's the difference between a CRM that happens to work and one
that was actually designed to be a platform.

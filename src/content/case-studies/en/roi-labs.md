---
title: "ROI Labs Growth Partner"
role: "Founder & Lead Full-Stack Developer"
category: "saas"
stack: ["Astro", "Next.js", "Prisma", "PostgreSQL"]
repoUrl: "https://github.com/JeanZorzetti/roilabs"
order: 3
cover: "../../../assets/work/roi-labs.png"
coverAlt: "ROI Labs landing page: the headline \"Construímos sua venda online. Você paga quando vende\" beside a spec card listing the niche, status, zero fixed cost and one-partner-per-niche exclusivity."
summary: "A venture-marketplace monorepo — institutional site, e-commerce, and admin panel — architected upfront to scale to 30+ market niches, one operator per niche per hub."
---

ROI Labs Growth Partner is a venture-marketplace model: one operating
partner per niche per hub, similar in spirit to a BNI chapter, but built as
software from day one instead of bolted on later.

The monorepo covers the full stack of that model: an Astro institutional
site, a live e-commerce storefront for the first hub (Goiânia, porcelain
tile), and a Next.js + Prisma admin panel for the operators. The e-commerce
layer includes a Google Merchant Center feed — normalizing product data
into an external marketplace's schema, the same integration shape a lot of
DTC/marketplace tooling needs.

The architecture was deliberately over-built for one niche: the goal from
the start was a structure that scales to 30+ niches without a rewrite, the
same reusable-core discipline behind the Sirius → Estetia fork. Status:
in production, pre-revenue — the current phase is supplier and operator
onboarding, not yet paying customers, and that's stated plainly here rather
than implied otherwise.

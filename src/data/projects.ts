// Categories are the one taxonomy the whole site shares — case studies read
// the same keys through the content collection schema.
export const categories = {
  saas: { en: 'SaaS product', pt: 'Produto SaaS' },
  ai: { en: 'AI & agents', pt: 'IA & agentes' },
  tools: { en: 'Dev tools', pt: 'Dev tools' },
  sites: { en: 'Sites & SEO', pt: 'Sites & SEO' },
} as const;

export type Category = keyof typeof categories;

export interface Project {
  slug: string;
  name: string;
  url: string;
  category: Category;
  stack: string[];
  blurb: { en: string; pt: string };
}

export const projects: Project[] = [
  {
    slug: 'cannibal-scan',
    name: 'CannibalScan',
    url: 'https://github.com/JeanZorzetti/cannibal_scan',
    category: 'tools',
    stack: ['Rust', 'WASM', 'Next.js', 'Mastra'],
    blurb: {
      en: 'An SEO content-cannibalization auditor that runs in the browser: drop in a crawl CSV and the parsing runs locally via Rust compiled to WebAssembly — zero server cost — with an OpenRouter-backed Mastra agent producing a prioritized fix list. Built to learn the Rust/WASM + Mastra stack.',
      pt: 'Um auditor de canibalização de conteúdo de SEO que roda no navegador: você arrasta um CSV de crawl e o parsing roda localmente via Rust compilado pra WebAssembly — custo de servidor zero — com um agente Mastra (OpenRouter) gerando uma lista de correções priorizada. Construído pra aprender o stack Rust/WASM + Mastra.',
    },
  },
  {
    slug: 'sem-swarm',
    name: 'SEM-Swarm',
    url: 'https://github.com/JeanZorzetti/sem-swarm',
    category: 'ai',
    stack: ['Python', 'Local SLMs'],
    blurb: {
      en: 'A heterogeneous swarm of small local language models (1.5B–3.8B parameters) coordinating through a shared epistemic memory instead of a central orchestrator — each model gets exactly the cognitive capability its sub-task needs, running entirely on a ~7-10GB RAM notebook.',
      pt: 'Um enxame heterogêneo de modelos de linguagem pequenos e locais (1.5B–3.8B parâmetros) coordenados por uma memória epistêmica compartilhada em vez de um orquestrador central — cada modelo recebe exatamente a capacidade cognitiva que sua subtarefa exige, rodando inteiramente num notebook de ~7-10GB de RAM.',
    },
  },
  {
    slug: 'tapepro',
    name: 'TapePro',
    url: 'https://tapepro.roilabs.com.br',
    category: 'sites',
    stack: ['Astro', 'Tailwind'],
    blurb: {
      en: "A client project: a separate, SEO-first site for TapePro, a B2B custom adhesive tape manufacturer, built because the client's official site had no content strategy and no competitor in the niche was targeting long-tail technical search at all.",
      pt: 'Projeto de cliente: um site à parte, SEO-first, pra TapePro, fabricante B2B de fitas adesivas personalizadas, construído porque o site oficial do cliente não tinha estratégia de conteúdo e nenhum concorrente do nicho mirava busca técnica de cauda longa.',
    },
  },
  {
    slug: 'meridian',
    name: 'Meridian',
    url: 'https://github.com/JeanZorzetti/meridian',
    category: 'sites',
    stack: ['Astro', 'React', 'shadcn/ui'],
    blurb: {
      en: 'A practice piece, not a shipped product: a "Dark Swiss" design system and marketing site built specifically to demonstrate front-end/UI polish for a job application — living style guide, a self-drawing chart component, WCAG AA contrast verified.',
      pt: 'Uma peça de prática, não um produto em produção: um design system "Dark Swiss" e site institucional construídos especificamente pra demonstrar acabamento de front-end/UI numa candidatura — style guide vivo, um componente de gráfico que se autodesenha, contraste WCAG AA verificado.',
    },
  },
];

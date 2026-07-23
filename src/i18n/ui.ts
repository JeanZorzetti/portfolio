export const languages = {
  en: 'English',
  pt: 'Português',
} as const;

export const defaultLang = 'en' as const;

export type Lang = keyof typeof languages;

export const ui = {
  en: {
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.resume': 'Resume',
    'hero.tagline': 'Full-Stack Engineer, AI-augmented.',
    'hero.subtitle':
      'I ship production B2B SaaS end to end — CRMs, payments, multi-agent systems — and use agentic development with Claude Code to move faster without cutting corners.',
    'meta.role.label': 'Role',
    'meta.role.value': 'Full-stack engineer · systems architect',
    'meta.based.label': 'Based',
    'meta.based.value': 'Goiânia, Brazil (UTC−3) · remote-only',
    'meta.shipping.label': 'Shipping',
    'meta.shipping.value': '10+ production B2B SaaS platforms since 2025',
    'meta.method.label': 'Method',
    'meta.method.value': 'Agentic development with Claude Code',
    'featured.heading': 'Case studies',
    'grid.heading': 'More projects',
    'howibuild.heading': 'How I build',
    'about.heading': 'About',
    'cta.contact': 'Get in touch',
    'cta.resume': 'Download résumé (PDF)',
    'footer.rights': 'All rights reserved.',
  },
  pt: {
    'nav.work': 'Projetos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.resume': 'Currículo',
    'hero.tagline': 'Engenheiro Full-Stack, com IA como multiplicador.',
    'hero.subtitle':
      'Entrego SaaS B2B em produção de ponta a ponta — CRMs, pagamentos, sistemas multi-agente — usando desenvolvimento agentic com Claude Code pra ganhar velocidade sem cortar qualidade.',
    'meta.role.label': 'Função',
    'meta.role.value': 'Engenheiro full-stack · arquiteto de sistemas',
    'meta.based.label': 'Base',
    'meta.based.value': 'Goiânia, Brasil (UTC−3) · só remoto',
    'meta.shipping.label': 'Entregas',
    'meta.shipping.value': '10+ plataformas B2B SaaS em produção desde 2025',
    'meta.method.label': 'Método',
    'meta.method.value': 'Desenvolvimento agentic com Claude Code',
    'featured.heading': 'Case studies',
    'grid.heading': 'Mais projetos',
    'howibuild.heading': 'Como eu construo',
    'about.heading': 'Sobre',
    'cta.contact': 'Fale comigo',
    'cta.resume': 'Baixar currículo (PDF)',
    'footer.rights': 'Todos os direitos reservados.',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

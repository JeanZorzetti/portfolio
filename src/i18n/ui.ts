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
    'featured.heading': 'Case studies',
    'grid.heading': 'More projects',
    'howibuild.heading': 'How I build',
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
    'featured.heading': 'Case studies',
    'grid.heading': 'Mais projetos',
    'howibuild.heading': 'Como eu construo',
    'cta.contact': 'Fale comigo',
    'cta.resume': 'Baixar currículo (PDF)',
    'footer.rights': 'Todos os direitos reservados.',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

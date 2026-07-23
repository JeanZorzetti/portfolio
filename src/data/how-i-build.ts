export interface HowIBuildStep {
  num: string;
  status: 'SPEC_OK' | 'EXECUTING' | 'PASSED' | 'DEPLOYED';
  title: { en: string; pt: string };
  desc: { en: string; pt: string };
}

// `status` stays terminal-style English in both locales — these read as CI/build
// status tags, not prose. Only PASSED/DEPLOYED may use the emerald semantic
// accent (spec section E: emerald means "this literally passed", never decoration).
export const howIBuildSteps: HowIBuildStep[] = [
  {
    num: '01',
    status: 'SPEC_OK',
    title: { en: 'Architecture & Spec', pt: 'Arquitetura & Spec' },
    desc: {
      en: 'Rigorous system boundaries, TypeScript contracts, and scope defined before any code is written.',
      pt: 'Limites de sistema, contratos de tipos e escopo definidos com rigor antes de qualquer linha de código.',
    },
  },
  {
    num: '02',
    status: 'EXECUTING',
    title: { en: 'Agentic Execution', pt: 'Execução Agêntica' },
    desc: {
      en: 'Claude Code carries out the plan task by task inside the boundaries the spec set.',
      pt: 'O Claude Code executa o plano tarefa por tarefa dentro dos limites definidos pela spec.',
    },
  },
  {
    num: '03',
    status: 'PASSED',
    title: { en: 'Human QA & Review', pt: 'QA Humano & Revisão' },
    desc: {
      en: 'Continuous human-in-the-loop review, refactoring, and automated tests — the agent multiplies throughput, it does not replace accountability.',
      pt: 'Revisão humana contínua, refatoração e testes automatizados — o agente multiplica throughput, não substitui a responsabilidade pelo que vai pro ar.',
    },
  },
  {
    num: '04',
    status: 'DEPLOYED',
    title: { en: 'CI/CD & Shipping', pt: 'CI/CD & Deploy' },
    desc: {
      en: 'Static, zero-bundle build and deploy — the same bar as a human-authored PR.',
      pt: 'Build estático, zero-bundle, e deploy — a mesma régua de um PR escrito por humano.',
    },
  },
];

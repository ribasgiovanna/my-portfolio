export type Lang = 'pt' | 'en';

export const ui = {
  pt: {
    'meta.title': 'Giovanna Ribas · Desenvolvedora de Software',
    'meta.description':
      'Desenvolvedora de Software em Curitiba: automação, dados e IA aplicada (Python, RAG, LLMs). Engenharia de Software na PUCPR.',
    'skip': 'Pular para o conteúdo',
    'nav.projects': 'Projetos',
    'nav.experience': 'Experiência',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.lang': 'English',
    'nav.langShort': 'EN',
    'hero.role': 'Desenvolvedora de Software',
    'hero.focus': 'Automação, Dados e IA Aplicada',
    'hero.lead':
      'Construo tecnologia para tirar das pessoas o trabalho manual: automações em produção, assistentes com IA que respondem sobre documentos e sistemas que equipes usam todos os dias.',
    'hero.badge': 'Aprovada na Apple Developer Academy · PUCPR',
    'hero.cta.projects': 'Ver projetos',
    'hero.cta.contact': 'Falar comigo',
    'projects.title': 'Projetos',
    'projects.lead': 'O que construí, o meu papel em cada um e o que ficou de pé.',
    'projects.more': 'Outros projetos',
    'projects.read': 'Ler o caso',
    'projects.back': 'Voltar aos projetos',
    'projects.role': 'Meu papel',
    'projects.team': 'Equipe',
    'projects.stack': 'Stack',
    'projects.links': 'Links',
    'status.live': 'No ar',
    'status.prototype': 'Protótipo',
    'status.ongoing': 'Em andamento',
    'status.done': 'Concluído',
    'experience.title': 'Experiência',
    'experience.dev': 'Desenvolvimento',
    'experience.leadership': 'Liderança',
    'about.title': 'Sobre',
    'outside.text':
      'Fora do código eu também desenho, fotografo e cozinho. O meu portfólio anterior, com essa parte criativa, continua guardado.',
    'outside.link': 'Ver o portfólio anterior',
    'contact.title': 'Contato',
    'contact.lead': 'Quer trocar ideias sobre automação, IA aplicada ou mulheres na tecnologia? Me manda uma mensagem.',
    'contact.email': 'E-mail',
    'footer.built': 'Feito por Giovanna Ribas com Astro.',
  },
  en: {
    'meta.title': 'Giovanna Ribas · Software Developer',
    'meta.description':
      'Software Developer in Curitiba, Brazil: automation, data and applied AI (Python, RAG, LLMs). Software Engineering at PUCPR.',
    'skip': 'Skip to content',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.lang': 'Português',
    'nav.langShort': 'PT',
    'hero.role': 'Software Developer',
    'hero.focus': 'Automation, Data & Applied AI',
    'hero.lead':
      'I build technology that takes manual work off people’s hands: automations in production, AI assistants that answer questions about documents, and systems teams rely on every day.',
    'hero.badge': 'Accepted into the Apple Developer Academy · PUCPR',
    'hero.cta.projects': 'See projects',
    'hero.cta.contact': 'Get in touch',
    'projects.title': 'Projects',
    'projects.lead': 'What I built, my role in each one and what is still standing.',
    'projects.more': 'Other projects',
    'projects.read': 'Read the case',
    'projects.back': 'Back to projects',
    'projects.role': 'My role',
    'projects.team': 'Team',
    'projects.stack': 'Stack',
    'projects.links': 'Links',
    'status.live': 'Live',
    'status.prototype': 'Prototype',
    'status.ongoing': 'In progress',
    'status.done': 'Completed',
    'experience.title': 'Experience',
    'experience.dev': 'Development',
    'experience.leadership': 'Leadership',
    'about.title': 'About',
    'outside.text':
      'Outside of code I also draw, take photos and cook. My previous portfolio, with that creative side, is still there.',
    'outside.link': 'See the previous portfolio',
    'contact.title': 'Contact',
    'contact.lead': 'Want to talk about automation, applied AI or women in tech? Send me a message.',
    'contact.email': 'Email',
    'footer.built': 'Built by Giovanna Ribas with Astro.',
  },
} as const;

export type UiKey = keyof (typeof ui)['pt'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key];
}

// Project detail pages live under a localized folder name.
export const projectBase: Record<Lang, string> = { pt: '/projetos', en: '/en/projects' };
export const homePath: Record<Lang, string> = { pt: '/', en: '/en/' };

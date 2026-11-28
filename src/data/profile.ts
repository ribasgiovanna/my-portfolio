import type { Lang } from '../i18n/ui';

// Wording follows the LinkedIn texts approved on 25–28 Nov 2026. Employer work is
// described at competence level only: no internal systems, documents or clients.

export const links = {
  github: 'https://github.com/ribasgiovanna',
  linkedin: 'https://www.linkedin.com/in/giovannaribasdosreis/',
  email: 'giovannareis07@gmail.com',
  coffeeInstagram: 'https://www.instagram.com/coffeecodepucpr',
};

export interface Role {
  title: string;
  org: string;
  type?: string;
  period?: string;
  intro: string;
  bullets: string[];
  stack?: string[];
}

export const experience: Record<Lang, { dev: Role[]; leadership: Role[] }> = {
  pt: {
    dev: [
      {
        title: 'Engenheira de Software',
        org: 'Condo Consult',
        type: 'Estágio',
        period: 'abr. 2026 – atual',
        intro:
          'Desenvolvo os sistemas internos de uma garantidora de condomínios, do levantamento de necessidades com as áreas até a implantação e o suporte a quem usa.',
        bullets: [
          'Automatizei o processamento de rateios condominiais, antes feito à mão, com validação dos dados para evitar erros.',
          'Desenvolvi um assistente com IA (RAG) que responde às perguntas da equipe sobre documentos internos.',
          'Criei relatórios gerenciais gerados automaticamente com IA, no lugar da consolidação manual de informações.',
          'Atendo os chamados de quem usa os sistemas e acompanho a implantação e o monitoramento em produção.',
        ],
        stack: ['Python', 'Next.js', 'TypeScript', 'SQL', 'PostgreSQL', 'pgvector', 'LangChain', 'LangGraph', 'Docker', 'pytest'],
      },
      {
        title: 'Desenvolvedora Full Stack',
        org: 'Azevedo e Surkamp',
        type: 'Freelance',
        intro: 'Desenvolvo o sistema interno do escritório e trabalho lado a lado com quem usa no dia a dia.',
        bullets: [
          'Automatizei rotinas administrativas recorrentes, como lembretes e mensagens enviadas pelo sistema.',
          'Desenvolvi a consulta a documentos do escritório com IA (RAG).',
          'Integrei o sistema a outras aplicações, reunindo numa só tela informações que antes ficavam espalhadas.',
          'Conduzo reuniões com os usuários para levantar requisitos, priorizar demandas e validar entregas.',
        ],
        stack: ['Next.js', 'TypeScript', 'RAG', 'pgvector', 'LangGraph', 'APIs', 'Webhooks'],
      },
    ],
    leadership: [
      {
        title: 'Fundadora e Presidente',
        org: 'Coffee & Code · PUCPR',
        intro:
          'Fundei e presido o Coffee & Code, clube de tecnologia da PUCPR aberto a qualquer pessoa com interesse na área. Como fundadora e presidente, também respondo pela direção executiva do clube: estrutura, equipe e cargos, trilha de aprendizagem e qualidade de tudo o que é publicado.',
        bullets: [],
      },
      {
        title: 'Coordenadora do Campus Curitiba',
        org: 'Diretoria da Mulher · DCE PUCPR',
        period: 'out. 2026 – atual',
        intro:
          'Lidero a equipe da Diretoria no campus Curitiba, com projetos e eventos que dão voz, espaço e oportunidades a mulheres na universidade.',
        bullets: [
          'Conduzo o planejamento das iniciativas com a equipe.',
          'Articulo ações conjuntas com outras diretorias estudantis e setores da PUCPR.',
        ],
      },
      {
        title: 'Coordenadora de Eventos',
        org: 'Diretoria da Mulher · DCE PUCPR',
        period: 'mar. – out. 2026',
        intro: 'Planejei eventos sobre inclusão feminina, da programação à logística, incluindo palestrantes e expositoras.',
        bullets: [
          '“O que ninguém te ensina sobre independência financeira”: idealização e organização da palestra sobre autonomia econômica feminina.',
          '“Antes Elize do que Eliza: Vítima, Agressora ou Mulher em Defesa?”: idealização, organização e realização da palestra sobre violência contra a mulher.',
          'Feira “Quem Veio Antes de Nós?” (Mês da Consciência Negra): idealização e organização, com curadoria das expositoras, em parceria com a Diretoria de Pretos e Pardos e o Identidade PUCPR.',
        ],
      },
    ],
  },
  en: {
    dev: [
      {
        title: 'Software Developer',
        org: 'Condo Consult',
        type: 'Internship',
        period: 'Apr 2026 – present',
        intro:
          'I build the internal systems of a condominium guarantee company, from gathering requirements with each team through deployment and supporting the people who use them.',
        bullets: [
          'Automated condominium fee-splitting, which used to be done by hand, adding data validation to prevent errors.',
          'Built an AI assistant (RAG) that answers the team’s questions about internal documents.',
          'Created management reports generated automatically with AI, replacing the manual compilation of information.',
          'Handle support requests from the people who use our systems and oversee deployment and monitoring in production.',
        ],
        stack: ['Python', 'Next.js', 'TypeScript', 'SQL', 'PostgreSQL', 'pgvector', 'LangChain', 'LangGraph', 'Docker', 'pytest'],
      },
      {
        title: 'Full Stack Developer',
        org: 'Azevedo e Surkamp',
        type: 'Freelance',
        intro: 'I build the firm’s internal system and work side by side with the people who use it every day.',
        bullets: [
          'Automated recurring administrative routines, such as reminders and messages sent by the system.',
          'Built AI-powered search over the firm’s documents (RAG).',
          'Integrated the system with other applications, bringing information that used to be scattered into a single screen.',
          'Run meetings with users to gather requirements, prioritize requests and validate deliverables.',
        ],
        stack: ['Next.js', 'TypeScript', 'RAG', 'pgvector', 'LangGraph', 'APIs', 'Webhooks'],
      },
    ],
    leadership: [
      {
        title: 'Founder & President',
        org: 'Coffee & Code · PUCPR',
        intro:
          'I founded and lead Coffee & Code, a tech club at PUCPR open to anyone interested in the field. As founder and president, I also lead the club’s executive direction: its structure, team and roles, learning track, and the quality of everything we publish.',
        bullets: [],
      },
      {
        title: 'Campus Coordinator, Curitiba',
        org: 'Women’s Directorate · PUCPR Student Union',
        period: 'Oct 2026 – present',
        intro:
          'I lead the Directorate’s team on the Curitiba campus, with projects and events that give women a voice, space and opportunities at the university.',
        bullets: [
          'Lead the planning of our initiatives with the team.',
          'Coordinate joint actions with other student directorates and PUCPR departments.',
        ],
      },
      {
        title: 'Events Coordinator',
        org: 'Women’s Directorate · PUCPR Student Union',
        period: 'Mar – Oct 2026',
        intro: 'Planned events on women’s inclusion, from programming to logistics, including speakers and exhibitors.',
        bullets: [
          '“O que ninguém te ensina sobre independência financeira” (what no one teaches you about financial independence): came up with and organized the talk on women’s economic autonomy.',
          '“Antes Elize do que Eliza”: came up with, organized and ran the talk on violence against women.',
          '“Quem Veio Antes de Nós?” fair (Black Consciousness Month): came up with and organized the fair and curated its exhibitors, with the Directorate of Black and Brown Students and Identidade PUCPR.',
        ],
      },
    ],
  },
};

export const about: Record<Lang, string[]> = {
  pt: [
    'A parte do meu trabalho de que mais gosto vem depois da entrega: conferir que uma automação rodou sozinha e saber que alguém deixou de passar horas fazendo aquilo à mão.',
    'É por isso que estou na tecnologia. Sou estudante de Engenharia de Software na PUCPR e desenvolvo sistemas que equipes usam todos os dias. Já coloquei em produção automações que lidam com dados sensíveis, cuido dos chamados de quem usa os sistemas e construí assistentes com IA que respondem perguntas sobre documentos. Aprendi que um bom sistema começa ouvindo quem vai usá-lo e só está pronto quando roda com confiança.',
    'Fora do código, o que me move é a mesma ideia: abrir portas. Fundei e presido o Coffee & Code, clube de tecnologia da PUCPR aberto a qualquer pessoa com interesse na área. Na Diretoria da Mulher, coordeno o campus Curitiba e crio projetos e eventos que dão voz, espaço e oportunidades a mulheres, principalmente às que costumam ficar de fora desses lugares.',
  ],
  en: [
    'The part of my work I enjoy most comes after delivery: checking that an automation ran on its own and knowing someone no longer spends hours doing that task by hand.',
    'That’s why I’m in tech. I’m a Software Engineering student at PUCPR, and I build systems that teams rely on every day. I’ve put automations that handle sensitive data into production, I handle support requests from the people who use our systems, and I’ve built AI assistants that answer questions about documents. I’ve learned that a good system starts by listening to the people who will use it, and it’s only done when it runs reliably.',
    'Outside of code, what drives me is the same idea: opening doors. I founded and lead Coffee & Code, a tech club at PUCPR open to anyone interested in the field. At PUCPR’s Women’s Directorate, I coordinate the Curitiba campus and create projects and events that give women a voice, space and opportunities, especially those who are usually left out of these spaces.',
  ],
};

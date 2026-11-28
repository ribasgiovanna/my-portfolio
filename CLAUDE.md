# Contexto para o Claude neste repositório

Leia este arquivo inteiro antes de mexer em qualquer coisa. Ele resume as decisões, as regras e o que falta fazer no portfólio novo da Giovanna. Quando uma decisão mudar ou uma pendência for resolvida, **atualize este arquivo** na mesma alteração.

Converse com a Giovanna em **português**.

---

## 1. O que é este projeto

Portfólio novo e profissional de **Giovanna Ribas dos Reis**, estudante de Engenharia de Software na PUCPR (Curitiba).

- **Este repositório:** `github.com/ribasgiovanna/my-portfolio`. É o site novo.
- **Site atual (antigo):** `github.com/ribasgiovanna/ribasgiovanna.github.io`, no ar em https://ribasgiovanna.github.io/. Ele vai ser guardado como recordação, sem mudanças de conteúdo.
- **Estado:** em desenvolvimento local. **Nada foi publicado ainda.**

## 2. Regras que não podem ser quebradas

1. **Não publicar nem fazer push para produção sem a aprovação explícita dela.** Isso inclui ativar o GitHub Pages, trocar o nome de repositórios e mexer na `main` do repositório antigo. Ela quer ver e aprovar a prévia antes.
2. **Commits sem coautoria.** Nunca adicione `Co-Authored-By`, link de sessão ou qualquer menção ao Claude nos commits, nos PRs ou nos arquivos. A autora dos commits é ela: `Giovanna Ribas <giovannareis07@gmail.com>`. Ela já pediu isso mais de uma vez e chegou a apagar um repositório por causa disso.
3. **Não inventar fatos.** Nada de números, métricas, prêmios, datas ou projetos que não estejam numa fonte (ver seção 5). Se faltar um dado, deixe sem ou pergunte a ela.
4. **Trabalho em empresas só no nível de competência.** Condo Consult e Azevedo e Surkamp: sem nomes de sistemas internos, repositórios, clientes, documentos, prints, endpoints ou arquitetura. Use só os textos aprovados (seção 5). Os repositórios da conta `fdelfino93` são da empresa: não copie nada deles para cá.
5. **Nada com dados pessoais.** Os certificados da Apple Developer Academy mostram o CPF: não use os PDFs nem imagens deles.
6. **Ela não quer se vender como designer.** O design é um lado secundário. O Behance não aparece no topo.

## 3. Posicionamento e textos

- **Título:** Desenvolvedora de Software · Automação, Dados e IA Aplicada (Python, RAG, LLMs).
- **Ideia central:** tecnologia para tirar das pessoas o trabalho manual. O lado técnico (automação, dados, IA aplicada, sistemas em produção) e o lado humano (liderança no Coffee & Code e na Diretoria da Mulher, inclusão) contam a mesma história.
- **Idiomas:** português é o principal (`/`). O inglês é completo (`/en/`). Toda mudança de texto precisa ir para as duas línguas.
- **Novidade a destacar:** aprovada na Apple Developer Academy (PUCPR) em 27/11/2026.

### Cargos (iguais aos do LinkedIn)
| Cargo | Organização | Período |
|---|---|---|
| Engenheira de Software (estágio; vai virar PJ) | Condo Consult | abr. 2026 – atual |
| Desenvolvedora Full Stack (freelance) | Azevedo e Surkamp | **data a confirmar** |
| Fundadora e Presidente | Coffee & Code (PUCPR) | **data a confirmar** |
| Coordenadora do Campus Curitiba | Diretoria da Mulher, DCE PUCPR | out. 2026 – atual |
| Coordenadora de Eventos | Diretoria da Mulher, DCE PUCPR | mar. – out. 2026 |

Em inglês: Software Developer · Full Stack Developer · Founder & President · Campus Coordinator, Curitiba · Events Coordinator.

**Correção de fato:** ela **não** organizou o 1º "Literatura com Elas", só esteve presente. Não escreva que ela organizou.

## 4. Stack e comandos

- **Astro 7 + TypeScript**, site estático, sem framework de UI. CSS próprio com variáveis (sem Tailwind).
- **Node 22.23.4 ou mais novo** (exigência do Astro 7).
- **CI:** `.github/workflows/ci.yml` roda `npm run check` e `npm run build` a cada push. Não publica nada.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # checagem de tipos; precisa dar 0 erros
npm run build    # gera dist/
```

No Windows, se a pasta estiver no OneDrive, o `npm install` pode falhar com EPERM: pause a sincronização ou use uma pasta fora do OneDrive.

### Estrutura
| Caminho | O que é |
|---|---|
| `src/content.config.ts` | Schema da coleção `projects` |
| `src/content/projects/pt/*.md` e `en/*.md` | Um arquivo por projeto e idioma, com o mesmo nome nos dois |
| `src/data/profile.ts` | Experiência, Sobre e links (e-mail, GitHub, LinkedIn) |
| `src/i18n/ui.ts` | Textos fixos da interface (PT/EN) e caminhos por idioma |
| `src/components/Home.astro` | Página inicial: topo, projetos, experiência, sobre, contato |
| `src/components/ProjectCard.astro` | Card de projeto (moldura 16:10) |
| `src/components/ProjectPage.astro` | Página de cada projeto em destaque |
| `src/layouts/Base.astro` | `<head>`, menu, troca de idioma e rodapé |
| `src/styles/global.css` | Cores, fontes, modo escuro, botões e chips |
| `public/images/` | Foto, imagem de compartilhamento e imagens dos projetos |

### Campos de um projeto
`title`, `summary`, `kind`, `status` (`live` · `prototype` · `ongoing` · `done`), `year`, `role`, `team`, `stack`, `links`, `featured`, `order`, `image`, `imageAlt`, `imageFit` (`cover` · `contain`), `imagePosition`, `draft`.

- `featured: true` com texto no corpo do arquivo: o projeto entra nos destaques e ganha página em `/projetos/<slug>/` e `/en/projects/<slug>/`.
- `featured: false`: aparece só na lista "Outros projetos".
- `draft: true`: fica escondido.
- Strings do frontmatter que têm `:` precisam estar entre aspas.

### Identidade visual
É a mesma do site antigo: papel quente `#f6f2ec`, tinta `#1b1714`, destaque terracota `#a84d37`. Fraunces nos títulos, Inter no texto. Tem modo escuro automático. Os cards de projeto têm todos o mesmo tamanho, com imagem numa moldura 16:10.

## 5. Fontes dos fatos

- **Texto do LinkedIn (aprovado em 25–28/11/2026):** é a base do Sobre e da Experiência, que já estão em `src/data/profile.ts`. Mantenha a redação aprovada.
- **AdversIA:** `github.com/ribasgiovanna/AdversIA`. Hackathon da Cidadania OAB/PR 2026, equipe de 5 pessoas, papel dela: back-end e front-end. Usa a API do Claude, verifica automaticamente as citações no documento, tem 32 casos de demonstração e CI com testes offline. Protótipo em https://adversia.vercel.app.
- **MKpause:** `github.com/liz-whs/MKpause`, repositório da equipe. Em andamento, com React, TypeScript e Vite na interface, Laravel e PostgreSQL no back-end. Tem WCAG 2.1 AA, VLibras, Vitest com axe-core e uma chinchila como mascote oficial. O papel dela foi tirado dos commits: interface web, códigos de acesso, convite ao responsável com e-mail, integração do dashboard clínico, PianoPause na web e correções do MVP.
- **Cobot:** bot do Discord do Coffee & Code em Python e SQLite, numa VM da Oracle Cloud com systemd. O repositório é privado, então o card não tem link. **Não exponha o IP nem o acesso SSH** que aparecem no README de lá.
- **Acessa+:** `github.com/ribasgiovanna/acessa-mais`. Site individual sobre acessibilidade (cidade, internet, educação e trabalho, ferramentas), com VLibras.
- **Bloody Mary · DATASUS:** `github.com/ribasgiovanna/datasus`. Projeto de equipe na Harve. Ela teve a ideia e fez os módulos de extração (Selenium) e de tratamento. **Ainda não tem ML:** o projeto de ML com dados do DATASUS ainda não foi publicado, então não diga que tem.
- **Outros projetos:** Doggo (ESP32, em andamento), Pibble Express (Django; ela fez funcionários, painel e formulários), Corrida para a Faculdade (Pygame; arte gerada com IA) e Monitor de Bueiros (ESP32 e Blynk).

## 6. Pendências (o que fazer a seguir)

- [ ] **Amostra 47:** projeto ligado à disciplina de Lógica Matemática. Existe o repositório `github.com/ribasgiovanna/amostra-47`: leia o README e o histórico, escreva `src/content/projects/{pt,en}/amostra-47.md` só com fatos, confirme o papel dela e tire `draft: true`.
- [ ] **Datas** de início no Azevedo e Surkamp e no Coffee & Code: perguntar a ela.
- [ ] **Acessa+:** perguntar se ele está publicado em algum endereço e, se estiver, adicionar o link.
- [ ] **Foto:** hoje é a foto do crachá do site antigo (`public/images/giovanna.webp`). Perguntar se ela quer outra.
- [ ] **Imagem de compartilhamento** (`public/images/og.png`): é provisória, veio do site antigo. Fazer uma nova (1200×630).
- [ ] **CV:** o link antigo no Drive é da época do processo seletivo. Atualizar só depois que os termos do PJ estiverem fechados.
- [ ] **Acessibilidade no CI:** adicionar uma checagem com axe ou Lighthouse.
- [ ] **Workflow de deploy** (GitHub Pages por Actions): preparar, mas só ativar com aprovação dela.

## 7. Como publicar (só com aprovação dela)

O GitHub só publica na raiz `ribasgiovanna.github.io` a partir de um repositório com esse nome exato. O plano combinado é:

1. **Repositório antigo:** antes de renomear, ajustar no `index.html` dele o `canonical` e as tags `og:url` e `og:image` para `/apple/`, e adicionar `<meta name="robots" content="noindex">`. Depois, ela renomeia `ribasgiovanna.github.io` para **`apple`**, e o site antigo passa a ficar em `ribasgiovanna.github.io/apple/`. Os caminhos dele são relativos, então continua funcionando.
2. **Este repositório:** ela renomeia `my-portfolio` para **`ribasgiovanna.github.io`** e, em Settings → Pages, escolhe Source: GitHub Actions, usando o workflow de deploy.
3. Os links do site novo para `/apple/` já estão prontos: em "Sobre" e na página 404.

O `site` em `astro.config.mjs` já é `https://ribasgiovanna.github.io`. Não use `base`, porque o site fica na raiz.

## 8. Antes de entregar qualquer mudança

- Rode `npm run check` (0 erros) e `npm run build`.
- Abra no navegador e confira em PT e EN, no computador e com largura de celular (390 px): nada pode sobrepor nem rolar para o lado.
- Mostre a ela antes de publicar.
- Atualize este arquivo se alguma decisão ou pendência mudou.

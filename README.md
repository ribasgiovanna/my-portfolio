# giovannareis

Portfólio de **Giovanna Ribas dos Reis**: Desenvolvedora de Software · Automação, Dados e IA Aplicada.

Feito com [Astro](https://astro.build) e TypeScript. Site estático, em português (`/`) e inglês (`/en/`).

## Rodar no computador

Requer **Node 22.23.4 ou mais novo** (`node -v` para conferir).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site em dist/
npm run check    # checagem de tipos
```

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `src/content/projects/pt/*.md` e `en/*.md` | Um arquivo por projeto e idioma. `featured: true` coloca o projeto nos destaques e cria a página dele; `draft: true` esconde. |
| `src/data/profile.ts` | Experiência, Sobre e links de contato |
| `src/i18n/ui.ts` | Textos fixos da interface em PT e EN |
| `src/components/` | Home, card de projeto e página de projeto |
| `src/styles/global.css` | Cores, fontes e estilos base (modo claro e escuro) |
| `public/images/` | Imagens |

## Regras de conteúdo

- Só fatos: nada de números, métricas ou projetos inventados.
- Trabalho em empresas aparece só no nível de competência, sem sistemas, documentos ou clientes.
- Não publicar documentos com dados pessoais (por exemplo, certificados com CPF).

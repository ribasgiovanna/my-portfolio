---
title: "MKpause"
summary: "Plataforma de apoio à autorregulação emocional de estudantes na escola, com acompanhamento por professores e psicólogos conforme as permissões de cada perfil."
kind: "Projeto acadêmico · PUCPR"
status: ongoing
year: 2026
role: "Interface web e integrações com a API"
team: "Equipe de Engenharia de Software da PUCPR"
stack: [React, TypeScript, Vite, Vitest, axe-core, Laravel, PostgreSQL, Docker]
links:
  - { label: Repositório da equipe, url: "https://github.com/liz-whs/MKpause" }
featured: true
order: 2
image: /images/projects/mkpause.webp
imageFit: contain
imagePosition: center
imageAlt: "Chinchila, mascote do MKpause"
---

## O problema
Em momentos de sobrecarga emocional na escola, o estudante raramente tem um jeito simples de parar, entender como está e pedir ajuda, e quem cuida dele nem sempre fica sabendo a tempo.

## O que o MKpause faz
O estudante faz uma pausa curta e guiada: registra como está, faz uma atividade de autorregulação (respiração, jogos ou vídeos) e registra como se sente depois. Conforme o estado registrado, os profissionais vinculados recebem alertas. Professores, psicólogos escolares e psicólogos clínicos acompanham os estudantes com níveis de acesso diferentes. O MKpause é uma ferramenta de apoio: não faz diagnóstico nem substitui o atendimento profissional.

## O que eu fiz
- Criei a interface web do MKpause (React, TypeScript e Vite) e juntei o back-end e a interface na mesma base.
- Implementei o cadastro e o vínculo por códigos de acesso, o convite ao responsável e as notificações por e-mail.
- Integrei o dashboard clínico em React com a API e concluí os indicadores da administração.
- Adaptei o jogo PianoPause para rodar dentro da interface web e corrigi os fluxos do MVP: níveis, alertas, vídeos, som e escolas.

## Acessibilidade e qualidade
A interface segue a WCAG 2.1 AA: título por página, "Pular para o conteúdo", foco visível, alvos de toque grandes e respiração alternativa para quem prefere menos movimento. Tem VLibras, e os testes com Vitest incluem verificações automáticas com axe.

## Fundamentação
As decisões de design vêm de pesquisas publicadas, como respiração guiada em ritmo lento, jogos curtos e sem penalidade e paleta pouco saturada. A chinchila foi escolhida como mascote por ser um animal que se estressa com facilidade, como o estudante que precisa de uma pausa.

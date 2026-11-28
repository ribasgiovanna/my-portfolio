---
title: "Cobot"
summary: "Bot do Discord do Coffee & Code que publica os eventos do clube no fórum e apaga o post sozinho quando o prazo de inscrição termina."
kind: "Automação · Comunidade"
status: live
year: 2026
role: "Desenvolvimento e operação"
stack: [Python, SQLite, Discord, Oracle Cloud, systemd]
featured: true
order: 3
image: /images/projects/cobot.webp
imagePosition: center
imageAlt: "Mascote do Cobot, uma caneca de café com rosto de robô"
---

## O problema
Divulgar cada evento no Discord do clube e lembrar de tirar o post quando as inscrições acabavam era trabalho manual, e posts vencidos confundiam quem chegava.

## O que o Cobot faz
- A equipe publica um evento com um comando (`/evento criar`): título, descrição, datas, local, link, tipo, modalidade, valor, tema e imagem.
- As tags do fórum são aplicadas a partir dessas informações. Se uma tag não existir, o bot avisa quais faltaram em vez de falhar.
- Quando o prazo de inscrição termina, o post é apagado automaticamente.

## Como roda
O bot fica no ar 24 horas numa VM Linux da Oracle Cloud, como serviço do systemd: sobe junto com a máquina e reinicia sozinho se cair. Os eventos ativos ficam num banco SQLite na própria VM. O bot se recusa a iniciar se faltar alguma configuração, e um script publica as alterações que vão para o GitHub.

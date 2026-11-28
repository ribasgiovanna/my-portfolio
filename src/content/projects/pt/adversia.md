---
title: "AdversIA"
summary: "Assistente com IA para advogados de Direito de Família que lê o caso como se fosse a parte contrária e aponta contradições, alegações sem prova e perguntas difíceis antes da audiência."
kind: "Hackathon · IA aplicada"
status: prototype
year: 2026
role: "Back-end e front-end"
team: "Equipe de 5 pessoas, no Hackathon da Cidadania OAB/PR 2026"
stack: [Python, Claude API, Vercel, pypdf, python-docx, GitHub Actions]
links:
  - { label: Acessar o protótipo, url: "https://adversia.vercel.app" }
  - { label: Repositório, url: "https://github.com/ribasgiovanna/AdversIA" }
featured: true
order: 1
image: /images/projects/adversia.webp
imageAlt: "Tela inicial da AdversIA"
---

## O problema
Quem constrói uma tese tende a enxergar os pontos fortes e subestimar os fracos. Na prática, uma data que não bate, uma alegação sem prova ou uma pergunta inesperada aparecem tarde demais: na audiência.

## O que a AdversIA faz
O advogado envia os documentos do caso e escreve o que pretende defender. A AdversIA lê tudo como o advogado da outra parte e devolve um relatório com os pontos vulneráveis, um plano de provas e uma simulação de audiência.

## O que eu fiz
Trabalhei no back-end e no front-end do protótipo, durante e depois do hackathon.

- **Verificação das citações:** todo trecho citado pela IA é conferido automaticamente no documento enviado. O relatório mostra "trecho conferido no documento" ou avisa que o trecho exato não foi encontrado.
- **IA que não inventa:** nenhuma lei, artigo ou decisão é citada se não estiver nos documentos. Quando a base é insuficiente, o sistema diz isso em vez de afirmar.
- **Testes e CI:** testes offline (checagem das citações, controle de acesso, leitura de documentos e dados da demonstração) rodam a cada push no GitHub Actions.
- **Demonstração:** 32 casos fictícios prontos para testar sem dados reais.

## O que aprendi
IA útil é IA que dá para verificar. Chamar o modelo é a parte fácil; o difícil é confiar na resposta.

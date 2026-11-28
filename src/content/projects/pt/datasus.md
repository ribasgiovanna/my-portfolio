---
title: "Bloody Mary · DATASUS"
summary: "Extração automática (RPA) e tratamento dos registros de hemoterapia do Paraná no DATASUS, com um painel para comparar os meses e os anos."
kind: "Dados · Automação"
status: done
year: 2026
role: "Ideia do projeto, módulos de extração e de tratamento"
team: "Equipe de 3 pessoas, projeto final do curso de Python da Harve"
stack: [Python, Selenium, pandas, BeautifulSoup, Streamlit]
links:
  - { label: Repositório, url: "https://github.com/ribasgiovanna/datasus" }
featured: true
order: 5
image: /images/projects/datasus.webp
imageAlt: "Painel do Banco de Sangue com dados do DATASUS"
---

## O problema
Consultar períodos diferentes no TabNet do DATASUS significa repetir os mesmos passos num sistema antigo e lento e juntar os resultados à mão.

## O que eu fiz
Propus o tema e fiz os módulos de extração e de tratamento.

- **Extração (RPA):** o Selenium preenche os filtros do TabNet e lê a tabela de resultado, com esperas explícitas em cada interação.
- **Tratamento:** remove os rodapés de "Total", linhas e colunas vazias e padroniza os nomes das colunas.

## Confiabilidade
O pipeline foi feito para continuar quando uma etapa falha: cada período roda no seu próprio processo, os períodos já baixados são pulados numa nova execução, e a leitura da tabela tenta três estratégias em sequência.

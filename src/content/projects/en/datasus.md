---
title: "Bloody Mary · DATASUS"
summary: "Automated extraction (RPA) and cleaning of Paraná's hemotherapy records from DATASUS, with a dashboard to compare months and years."
kind: "Data · Automation"
status: done
year: 2026
role: "Project idea, extraction and cleaning modules"
team: "Team of 3, final project of the Python course at Harve"
stack: [Python, Selenium, pandas, BeautifulSoup, Streamlit]
links:
  - { label: Repository, url: "https://github.com/ribasgiovanna/datasus" }
featured: true
order: 5
image: /images/projects/datasus.webp
imageAlt: "Blood Bank dashboard built on DATASUS data"
---

## The problem
Querying different periods on the DATASUS TabNet means repeating the same steps in an old, slow government system and stitching the results together by hand.

## What I did
I proposed the topic and built the extraction and cleaning modules.

- **Extraction (RPA):** Selenium fills in the TabNet filters and reads the result table, with explicit waits on every interaction.
- **Cleaning:** removes the "Total" footers and empty rows and columns, and normalizes column names.

## Reliability
The pipeline keeps going when a step fails: each period runs in its own process, periods already downloaded are skipped on the next run, and reading the table tries three strategies in turn.

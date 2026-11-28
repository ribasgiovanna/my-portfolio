---
title: "MKpause"
summary: "A platform that supports students' emotional self-regulation at school, with follow-up by teachers and psychologists according to each role's permissions."
kind: "Academic project · PUCPR"
status: ongoing
year: 2026
role: "Web interface and API integrations"
team: "PUCPR Software Engineering team"
stack: [React, TypeScript, Vite, Vitest, axe-core, Laravel, PostgreSQL, Docker]
links:
  - { label: Team repository, url: "https://github.com/liz-whs/MKpause" }
featured: true
order: 2
image: /images/projects/mkpause.webp
imageFit: contain
imagePosition: center
imageAlt: "Chinchilla, the MKpause mascot"
---

## The problem
When students feel overwhelmed at school, they rarely have a simple way to stop, understand how they feel and ask for help, and the people who look after them don't always find out in time.

## What MKpause does
Students take a short, guided pause: they log how they feel, do a self-regulation activity (breathing, games or videos) and log how they feel afterwards. Depending on what they logged, the professionals linked to them get alerts. Teachers, school psychologists and clinical psychologists follow students with different access levels. MKpause is a support tool: it does not diagnose or replace professional care.

## What I did
- Built the MKpause web interface (React, TypeScript and Vite) and brought the back end and the interface into one codebase.
- Implemented sign-up and linking through access codes, the guardian invitation and email notifications.
- Integrated the React clinical dashboard with the API and finished the administration indicators.
- Adapted the PianoPause game to run inside the web interface and fixed the MVP flows: levels, alerts, videos, sound and schools.

## Accessibility and quality
The interface follows WCAG 2.1 AA: a title per page, "Skip to content", visible focus, large touch targets and an alternative breathing exercise for people who prefer less motion. It has VLibras (Brazilian Sign Language), and the Vitest suite includes automated axe checks.

## Research behind it
Design decisions come from published research, such as slow-paced guided breathing, short games with no penalty and a low-saturation palette. The chinchilla was chosen as the mascot because it gets stressed easily, like a student who needs a pause.

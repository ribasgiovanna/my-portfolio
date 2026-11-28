---
title: "AdversIA"
summary: "An AI assistant for family-law lawyers that reads the case as opposing counsel would and points out contradictions, unproven claims and hard questions before the hearing."
kind: "Hackathon · Applied AI"
status: prototype
year: 2026
role: "Back end and front end"
team: "Team of 5, at the OAB/PR Citizenship Hackathon 2026"
stack: [Python, Claude API, Vercel, pypdf, python-docx, GitHub Actions]
links:
  - { label: Try the prototype, url: "https://adversia.vercel.app" }
  - { label: Repository, url: "https://github.com/ribasgiovanna/AdversIA" }
featured: true
order: 1
image: /images/projects/adversia.webp
imageAlt: "AdversIA home screen"
---

## The problem
Whoever builds a case theory tends to see its strengths and underestimate its weak spots. In practice, a date that doesn't match, an unproven claim or an unexpected question shows up too late: at the hearing.

## What AdversIA does
The lawyer uploads the case documents and writes what they intend to argue. AdversIA reads everything as opposing counsel and returns a report with the vulnerable points, an evidence plan and a hearing simulation.

## What I did
I worked on the prototype's back end and front end, during and after the hackathon.

- **Citation checks:** every passage the AI quotes is automatically verified against the uploaded document. The report shows "passage verified in the document" or warns that the exact passage was not found.
- **AI that doesn't make things up:** no statute, article or court decision is cited unless it appears in the documents. When the basis is insufficient, it says so instead of asserting.
- **Tests and CI:** offline tests (citation checks, access control, document reading and demo data) run on every push in GitHub Actions.
- **Demo:** 32 fictional cases ready to try without real data.

## What I learned
Useful AI is AI you can verify. Calling the model is the easy part; trusting the answer is the hard one.

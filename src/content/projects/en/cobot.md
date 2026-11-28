---
title: "Cobot"
summary: "Coffee & Code's Discord bot, which posts the club's events to the forum and deletes each post on its own when registration closes."
kind: "Automation · Community"
status: live
year: 2026
role: "Development and operations"
stack: [Python, SQLite, Discord, Oracle Cloud, systemd]
featured: true
order: 3
image: /images/projects/cobot.webp
imagePosition: center
imageAlt: "The Cobot mascot, a coffee mug with a robot face"
---

## The problem
Posting every event on the club's Discord and remembering to take the post down once registration closed was manual work, and expired posts confused newcomers.

## What Cobot does
- The team posts an event with one command (`/evento criar`): title, description, dates, place, link, type, format, price, topic and an image.
- Forum tags are applied from that information. If a tag doesn't exist, the bot says which ones are missing instead of failing.
- When registration closes, the post is deleted automatically.

## How it runs
The bot runs 24/7 on a Linux VM in Oracle Cloud as a systemd service: it starts with the machine and restarts itself if it crashes. Active events are stored in SQLite on the VM. The bot refuses to start if any setting is missing, and a script deploys whatever was pushed to GitHub.

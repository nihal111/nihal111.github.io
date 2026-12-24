---
layout: post
title: "Mobile Hacking, Without Leaving the CLI"
date: 2026-04-09
comments: true
tags:
- AI
- CLI
- Mobile
- Developer Workflow
---

## Why I Built This

I tried OpenClaw twice, a few months apart. For longer tasks, I found it easier to follow the work in a terminal than through a messaging app.

Message delivery could be inconsistent, context could get mixed between threads, and long-running jobs weren’t always reliable.

I found reports of similar problems:

- Telegram ordering bug report: [Issue #10848](https://github.com/openclaw/openclaw/issues/10848)
- WhatsApp document metadata bug report: [Issue #10862](https://github.com/openclaw/openclaw/issues/10862)
- Thread/context leakage report: [Issue #10838](https://github.com/openclaw/openclaw/issues/10838)
- Process/memory pressure report: [Issue #10864](https://github.com/openclaw/openclaw/issues/10864)
- Security advisories page: [openclaw/openclaw advisories](https://github.com/openclaw/openclaw/security/advisories)

At the same time, the April 4, 2026 Claude subscription change pushed many third-party harness setups toward extra usage/API billing:

- TechCrunch (Apr 4, 2026): [Anthropic says Claude Code subscribers will need to pay extra for OpenClaw usage](https://techcrunch.com/2026/04/04/anthropic-says-claude-code-subscribers-will-need-to-pay-extra-for-openclaw-support/)
- Axios (Apr 6, 2026): [The AI agent buffet is closed](https://www.axios.com/2026/04/06/anthropic-openclaw-subscription-openai)
- OpenClaw FAQ reference on billing/auth paths: [OpenClaw FAQ](https://docs.openclaw.ai/help/faq)

Codex and Claude Code were already working well for me in the terminal. I wanted a way to manage those sessions from my phone.

I’d spent months trying to work from my phone without having to reach for my laptop. Every setup still had something that sent me back to it.

With AI Traffic Control and Wispr Flow, I can dictate instructions from my phone and send them to an agent running on my Mac.

## What Is AI Traffic Control

AI Traffic Control is a dashboard for managing coding-agent sessions from a phone.

- Browser terminal layer (`xterm.js`) over `ttyd`
- Persistent `tmux` sessions
- Session status at a glance
- Usage meters showing how much quota each provider has left
- Shortcuts for jobs I run repeatedly
- A launcher for choosing the provider, task template, persona, and working directory

## What It Looks Like

### Dashboard overview

<div class="center">
  <img src="/img/ai-traffic-control-dashboard.jpg" alt="Dashboard overview" height="780" />
  <p><em>Provider usage, task shortcuts, and running agent sessions in one view.</em></p>
</div>

### Browser terminal view

<div class="center">
  <img src="/img/ai-traffic-control-terminal.jpg" alt="Browser terminal view" height="780" />
  <p><em>A running terminal session, opened from my phone.</em></p>
</div>

### Starting a session

<div class="center">
  <img src="/img/ai-traffic-control-launcher.jpg" alt="Session launcher" height="780" />
  <p><em>Choose a provider, task template, persona, and working directory, then launch the session.</em></p>
</div>

### Session status

<div class="center">
  <img src="/img/ai-traffic-control-sessions.jpg" alt="Session status" height="780" />
  <p><em>Each session is marked active, idle, or unborn—not yet started.</em></p>
</div>

## What Improved in Practice

- I can see fleet states instantly (`active`, `idle`, `unborn`)
- I can jump into any session from phone or desktop
- I can use provider windows and weekly quotas deliberately instead of guessing
- I can launch repeatable jobs with one tap instead of setup rituals

The old mobile loop was always:

`Open terminal app -> reconnect -> SSH -> attach tmux -> inspect each session`

Now I can check session status in the dashboard and open the one I need.

## Harder to switch off

Once I could check on an agent from my phone, it became harder to stop building. There was always another result to look at or another instruction to send.

Steve Yegge describes a similar problem in [*The AI Vampire*, February 11, 2026](https://steve-yegge.medium.com/the-ai-vampire-eda6e4f07163). He writes: "As an individual developer, you need to fight the vampire yourself, when you’re all alone, with nobody pushing you but the AI itself." He also writes: "So you’re damned if you do (you’ll be drained) and you’re damned if you don’t (you’ll be left behind.)"

## Remote access

The dashboard runs locally, and I reach it through a private network such as Tailscale.

[The code](https://github.com/nihal111/ai-traffic-control) is on GitHub. If you try it, I’d like to hear what breaks and what still makes you reach for a computer.

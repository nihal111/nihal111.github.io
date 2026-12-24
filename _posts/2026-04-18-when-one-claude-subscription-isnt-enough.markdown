---
layout: post
title: "When One Claude Subscription Isn't Enough"
date: 2026-04-18
comments: true
tags:
- AI
- Claude
- Developer Workflow
- CLI
---

## A five-hour quota in twenty minutes

On a busy build day, I can use up Claude Code’s five-hour quota in twenty to thirty minutes with Opus 4.7. Spreading that usage out only gets me so far: there’s also a weekly limit.

I started reserving Opus for planning and harder decisions, and using Haiku for smaller implementation tasks.

Even with that split, I regularly ran out of Pro quota before I was done working. Andrej Karpathy put this well in [a talk on AI as infrastructure](https://www.youtube.com/watch?v=LCEmiRjPEtQ):

> When LLMs go down or get throttled, the planet itself gets a little bit dumber. We're treating intelligence like electricity: metered, provisioned, subject to brownouts when demand exceeds supply.

Hitting the limit mid-task means switching models or waiting for the quota to reset.

## Why I didn’t upgrade to Max

I considered the Max 5x plan at $100 a month.

It didn't fit for two reasons:

1. I already pay for several AI tools, including ChatGPT for its advanced voice mode, which I prefer for conversations while driving. Those subscriptions add up.
2. I don't need 5x. I need a little more. Doubling my Pro capacity is plenty for how I actually work, especially with Codex picking up a real share of my day.

Doubling my Pro allowance would have been enough. I couldn’t justify $100 a month for capacity I didn’t expect to use.

## Could I use a second account?

I first checked whether multiple accounts were allowed. I found a [Reddit thread](https://www.reddit.com/r/ClaudeAI/comments/1hbwdb7/still_complaining_about_claudes_message_limits/) whose author shared a response from Anthropic saying that up to three accounts could use the same phone number and payment card. Based on that report, I decided to try a second Pro account.

## Switching between two accounts

I used both accounts regularly. When one ran out of quota, I switched to the other. The idea was to give the first account’s window time to reset while I kept working.

Switching manually meant logging out, authenticating the other account in the browser, and returning to the CLI. Repeating that every time I hit a limit quickly became tedious.

So I automated it.

## AI Traffic Control: One-Click Credential Switching

I added an account switcher to [AI Traffic Control](https://github.com/nihal111/ai-traffic-control) so I could change accounts directly from the dashboard.

Click **Switch** to see each saved account’s five-hour and weekly usage, then select the account you want to use. New Claude Code sessions use that account.

<div class="center">
  <img src="/img/claude-dashboard-switch-button.jpeg" alt="AI Traffic Control dashboard with Switch button" height="780" />
  <p><em>The dashboard shows a Switch button next to the Claude Pro provider. Tap it to open the account picker.</em></p>
</div>

<div class="center">
  <img src="/img/claude-account-switch-modal.jpeg" alt="Account switcher modal showing usage across accounts" height="780" />
  <p><em>The modal displays all registered Claude accounts with their 5-hour and weekly quota usage. One click switches to a new account; new sessions use the swapped credentials immediately.</em></p>
</div>

I can see which account is active and how much quota each has left. That gives me enough information to decide when to switch.

## Two accounts were enough

Two Pro accounts cost me $40 a month and have been enough for my workload. I haven’t needed a third.

Having the usage numbers and the switcher in the same place made two accounts practical to use.

As Claude became part of my daily work, keeping it available became a practical concern. For my workload, two Pro accounts provided enough capacity. A small addition to the dashboard made it easy to use.

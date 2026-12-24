---
layout: post
title: "I Built My Own Wispr Flow in an Evening"
date: 2026-04-10
comments: true
tags:
- AI
- Mobile
- Android
- Voice
- Developer Workflow
---

In my [previous post](https://nihal111.github.io/2026/04/09/mobile-hacking-without-leaving-the-cli/), I wrote about developing from my phone. Wispr Flow made that setup much easier to use: I could speak instructions while walking instead of typing them on a small screen.

I already pay for several AI tools and didn’t want another subscription when the free access ended. I wanted an alternative I could run myself.

I could run an open speech model on my Mac, which already handled most of my development.

## Keeping transcription on my own hardware

Voice notes can contain sensitive work, and I wanted the audio and transcripts to stay on my own hardware.

## The Android launch offer

When I checked on **April 10, 2026**, Wispr advertised two offers:

- Wispr’s help center has an **"Android Launch Promotion: 6-Month Free Pro Trial"** article saying new Android signups get 6 months of Pro, applied automatically, no promo code, and no charge unless you subscribe later.
- Wispr’s pricing page also says Android on Basic is **"Unlimited words per week on Android (limited time only)"** and that new accounts start with a 14-day Pro trial.

Links:

- [Android Launch Promotion: 6-Month Free Pro Trial (Wispr docs)](https://docs.wisprflow.ai/articles/5533071756-android-launch-promotion-6-month-free-pro-trial)
- [Wispr Flow Pricing](https://wisprflow.ai/pricing)
- [TechCrunch Android launch coverage](https://techcrunch.com/2026/02/23/wispr-flow-launches-an-android-app-for-ai-powered-dictation/)

## Built between sets

I built the core Android client in one evening, sending instructions from my phone between sets at the gym. (This is getting out of hand.)

I’d been testing in an emulator, so most of the app was already in place before I got home. Once I was back on Wi-Fi, I installed it on my phone to check how it behaved on the actual device.

<div class="center">
  <img src="/img/wispr-flow-selfhost-evening.jpg" alt="Building a self-hosted Wispr Flow-style Android workflow from mobile" height="780" />
  <p><em>Wispr Flow on the left; my version on the right.</em></p>
</div>

## What I Built

Two repos now work together:

- Android client (floating bubble, speech capture, text insertion): [WhisperClientAndroid](https://github.com/nihal111/WhisperClientAndroid)
- Self-hosted server for transcription on my Mac: [WhisperServer](https://github.com/nihal111/WhisperServer)

1. Phone captures speech from a floating bubble.
2. Audio is sent to my self-hosted server.
3. Server transcribes.
4. Text is inserted back into the focused field (or copied to clipboard fallback).

Tailscale lets my phone reach the Mac when I’m away from home Wi-Fi.

I started this as a fallback in case the free access ended. It has become one of the most useful tools I’ve built for myself.

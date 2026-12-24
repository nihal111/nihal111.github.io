---
layout: post
title: "Dancing with Claude's Credentials"
date: 2026-04-25
comments: true
tags:
- AI
- Claude
- Developer Workflow
- CLI
- OAuth
---

Vibe coding has dramatically shortened the distance between an idea and a working tool. I can describe a feature to Claude, try it, and move on to the next idea. My [Claude account switcher](/2026/04/18/when-one-claude-subscription-isnt-enough.html) grew out of that momentum. It worked on the first day and broke the next morning.

When it broke, I wanted to see how far I could get by testing Claude’s fixes and feeding back the results before I had to dig into the implementation myself. But we were now working with only partial information about a system we didn’t control. I couldn’t tell whether we were missing a crucial detail or I was pushing Claude Opus 4.7 past what it could figure out. There was always another plausible change to try, and I spent much of the following week trying them while the code grew around a problem we still didn’t fully understand.

The switcher lived in AI Traffic Control, my dashboard for tracking usage across accounts. I could tap **Switch** and carry on working with my other Claude subscription. Now both accounts returned `invalid_grant` when the dashboard tried to renew their credentials.

<div class="center">
  <img src="/img/claude-switch-card.jpeg" alt="Claude account card in AI Traffic Control showing the active primary account, remaining quota, and Switch button" width="688" height="185" />
  <p><em>The account switcher I’d added to AI Traffic Control, showing the active Claude account and its remaining quota.</em></p>
</div>

Understanding what followed requires two pieces of OAuth vocabulary. An **access token** authenticates requests. It expires, so a **refresh token** lets the application obtain a replacement without asking me to log in again. A successful renewal can also replace the refresh token, which means any saved copy needs to stay current.

On my Mac, Claude Code kept those credentials in the Keychain. My switcher saved a copy for each account and installed the selected account’s credentials into that entry.

That introduced a synchronization problem. Claude Code could renew an account’s credentials while it was active, leaving my saved copy behind. Switching back later could restore a refresh token that had already been used and replaced.

Keeping those copies current was an essential part of the job. I also took on another responsibility: having the dashboard renew credentials itself before switching accounts.

That second responsibility consumed most of the following week.

## A thousand lines later

I was vibe coding this with Claude. Each failure prompted another check or recovery path. We verified that saved credentials belonged to the expected account. If an account check rejected an access token, we tried renewing it.

Then those renewal requests started returning `429`: “Too Many Requests.”

We added a cooldown. When even a newly issued refresh token received a `429`, we suspected that the restriction applied to the whole account. We thought further attempts might prolong it, so the safeguards grew:

- **Per-lineage cooldowns:** wait ten minutes before trying the same refresh token again.
- **Per-alias refresh budgets:** allow at most six refresh attempts per saved account in 24 hours.
- **Auto-quarantine:** stop trying an account for 24 hours after three different refresh tokens received rate-limit errors.

These were limits we chose. We hadn’t established Anthropic’s actual threshold or whether another attempt extended a restriction.

I was running the switcher, trying the changes, and bringing the results back to Claude. As the failures continued, Claude moved through a succession of theories: stale credentials, too many refresh attempts, an account-wide restriction. I kept testing what it proposed. Each theory gave us another change to make, but we were still missing an explanation that accounted for the whole pattern.

The safeguards also complicated the evidence. After a real rejection, my code could block the next attempt locally and label that refusal `429` too. A subsequent rate-limit error could mean our own waiting period was still running, with no new request having reached Anthropic.

By then, the switcher had accumulated checks, budgets, cooldowns, recovery indicators, and documentation explaining why they should prevent another failure. Switching still broke.

## Why it worked for a few hours

Fresh login reliably bought me several hours of working switches. I had been treating that as evidence that the whole flow worked.

But switching usually didn’t require renewal during those hours. The dashboard could reuse the access token issued at login. As it approached expiry—or an account check rejected it—the dashboard tried to obtain a replacement. Those were the requests receiving `429`s.

An early renewal could even fail while the existing access token still worked, allowing the switch to succeed. Once that token expired, the failed renewal blocked switching.

That explained the delay without establishing that hours of switching had exhausted some allowance.

Claude Code could renew credentials successfully, while my dashboard’s requests failed. I started comparing how the two clients sent their requests.

I tried adding Claude Code’s `User-Agent` and `Accept` headers to my request, leaving the refresh token, body, and endpoint unchanged:

```
$ curl -H 'Content-Type: application/json' \
       -d "$BODY" https://platform.claude.com/v1/oauth/token
HTTP/2 429
{"error": "rate_limit_error", ...}

$ curl -H 'Content-Type: application/json' \
       -H 'User-Agent: axios/1.7.7' \
       -H 'Accept: application/json, text/plain, */*' \
       -d "$BODY" https://platform.claude.com/v1/oauth/token
HTTP/2 200
{"access_token": "...", ...}
```

At that point, the `429` looked like a red herring. I suspected the request was failing some kind of client validation on Claude’s end, and adding both headers got it accepted. I shipped the change.

Later, Claude Code showed an account’s usage at 100% even though I hadn’t been using it. Logging in again through Claude Code returned the reading to 0%. I interpreted this as special treatment of tokens issued through my client, but I had no direct evidence of an “untrusted bucket” or its accounting rules. What I had established was that getting a successful token response hadn’t made the overall workflow reliable.

## Giving the switcher a smaller job

Eventually, I removed the dashboard’s refresh calls.

An inactive account didn’t need a continuously valid access token. It needed a valid refresh token available when I used it again.

While account A was active, Claude Code handled its renewals. The dashboard copied the updated credentials back to A’s saved file and captured the latest available credentials before switching away. Selecting B installed B’s saved credentials into the Keychain. B was now active, so Claude Code could renew B’s access token when needed.

<div class="center">
  <img src="/img/claude-credential-hot-swap-diagram.png" alt="Four-stage credential-switching flow: mirror active credentials, save the outgoing account, select another profile, and install its credentials in the Keychain" />
  <p><em>The switcher saves the outgoing account’s latest credentials and installs the selected account’s saved credentials. Claude Code handles renewal once that account is active.</em></p>
</div>

This depended on preserving a valid refresh token. If that token had expired or become invalid, another login was still necessary.

The change removed roughly sixteen hundred lines across implementation, tests, and documentation. The dashboard no longer needed budgets and quarantines for refresh requests it no longer made.

## What I take away

I kept asking Claude to fix what I’d just seen, then running the switcher to see what happened next. After enough iterations, that became a kind of whack-a-mole. Each small fix made sense in isolation, so I kept going for quite a while before concluding that the overall approach deserved another look.

That was where I needed to slow down and work out what we actually knew. Comparing the requests myself gave me something concrete to test. It also made room for a question I’d been skipping: whether the dashboard needed to perform those refreshes in the first place.

We’d built around guesses about token limits, account restrictions, and retry penalties. I still couldn’t explain every response from Anthropic, but we could pare things down to the simplest problem we could solve: preserve each account’s latest credentials and let Claude Code handle renewal.

The frontier keeps moving, but it’s still jagged. A model that handles most of the work can still get stuck somewhere unexpected. Knowing when to dig deeper is part of working with these models.

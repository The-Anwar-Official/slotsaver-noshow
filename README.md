# SlotSaver — cut appointment no-shows

A tiny, free, browser-only tool for solo physiotherapists, chiropractors,
salons and small clinics. It flags which upcoming appointments are most
likely to no-show and sends a one-tap WhatsApp reminder (click-to-send
from your own number, so there is no SMS bill).

**Day 2 of a daily micro-SaaS build series.** Idea source: IdeaBrowser
Idea of the Day, 24 Dec 2026 — "SMS Appointment Tool That Cuts No-Shows
for Solo Chiropractors and Physios", adapted for India (WhatsApp instead
of paid SMS).

## What it does
- Add appointments (name, WhatsApp number, service, date/time, fee,
  past no-shows, confirmed or not)
- Risk score per slot (past no-shows + confirmation + timing) with
  High / Medium / Low badges
- Dashboard: today's slots, high-risk count, revenue at risk (₹),
  no-show rate
- One-tap WhatsApp reminder in English or Hinglish
  ("Reply 1 to Confirm, 2 to Reschedule")
- Mark confirmed / done / no-show, CSV export, demo data button
- Data stays in your browser (localStorage). No server, no login,
  no API keys, no cost.

## Run it
Open `index.html` in any browser. That is it.

## Tests
```bash
node test.js
```

## Honest notes
- The risk score is a simple heuristic, not a prediction guarantee.
- Reminders are click-to-send; nothing is sent automatically.
  Only message patients/clients who gave consent.
- No payments, accounts or cloud sync in this version. If real clinics
  want it, the next step is a hosted version with login + database
  (free tiers first).

## Why this idea (evidence, no earning guarantee)
- Starter Story: ClinicSense (scheduling + reminders for physios and
  wellness practitioners) reports 7-figure ARR, ~4,500 paid accounts.
- Case reports of reminder automation cutting no-shows (e.g. 18% → 9%
  in one physio clinic write-up) — results vary, not a promise.
- Similar tools charge roughly €29–$49/month abroad; whether Indian
  solo clinics will pay is still to be validated.

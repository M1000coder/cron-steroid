# Cron Steroid

**Stop guessing when that cron job actually runs.**

> Proof: a real parser (lists, ranges, steps, names, day-OR rule) turns the expression into plain English and lists the next runs.
> **Try it: open `index.html`, paste `0 9 * * 1-5`, check the next five runs.**

## Problem
Parse cron expressions in plain English and preview the next runs. Developers often paste sensitive input into online tools or juggle cheat sheets.

## Result
A real cron parser (lists, ranges, steps, names, classic day OR rule) with plain-English description, next-run preview and a field builder.

Everything runs locally in one autonomous `index.html` file — no network, no account, no tracking. Your input stays in your browser (local storage only) and can be exported/imported as JSON.

## Try
1. Open `index.html` in any modern browser (double-click works).
2. Click **Load sample** to see it work instantly.
3. Edit the fields — results update live. Export JSON to keep or share your setup.

Run the logic tests with Node:

```bash
node tests/test.js
```

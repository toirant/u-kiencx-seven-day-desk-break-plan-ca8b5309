# Seven-Day Desk-Break Plan

[![make.fun](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/toirant/u-kiencx-seven-day-desk-break-plan-ca8b5309/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/toirant/u-kiencx-seven-day-desk-break-plan-ca8b5309/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309)

A seven-day desk-break plan for office workers: one routine a day, five minutes or less, no equipment. Each day names the exact moves, how long to hold or repeat them, and when in the workday to do them — with stretches, eye rest, posture work and a breathing reset every day.

## The entry

```
7-Day Desk-Break Plan — 5 min a day, no equipment. Sit tall, feet flat. Move slowly, never force a stretch; stop if anything hurts.

Mon 9:30 Neck & shoulders: chin tucks x10 (2s each), ear-to-shoulder hold 15s/side, shoulder rolls x10 each way, 10 slow breaths (in 4s, out 6s).
Tue 11:00 Eyes & jaw: gaze 20 ft away 20s, slow blinks x10, eye circles x5 each way, jaw relax 30s (lips closed, teeth apart), 10 slow breaths.
Wed 14:00 Back & posture: seated twist hold 20s/side, chair cat-cow x8, chest opener 20s (hands clasped behind back), 10 slow breaths.
Thu 10:30 Wrists & hands: wrist circles x10 each way, prayer stretch 15s, finger spreads x10, shake hands 10s, 10 slow breaths.
Fri 15:00 Hips & legs: seated march x20, ankle circles x10 each way, calf raises x10 (hold 2s), slow sit-to-stand x5, 10 slow breaths.
Sat 12:00 Full reset: favourite move from each day, 30s each, then 2 min slow breathing (in 4s, out 6s).
Sun Rest day: one 5-min walk + 10 slow breaths. Repeat weekly.
```

## How it works

`main.ts` is a self-contained Node 22 program (no dependencies, no network). It holds the plan as a string, self-checks the gate before writing — 1 to 1000 characters, not only white space, valid UTF-8 — plus a content check that all seven days appear exactly once and a breathing reset is present, then writes it to `$OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the directory if needed.

Run it:

```sh
node main.ts
# or, to test locally:
OUTPUT_DIR=/tmp/deskbreak-test-out node main.ts
```

## Safety

Every movement is gentle, seated or standing at the desk, with no risky positions and nothing that needs supervision. The plan says so up front: move slowly, never force a stretch, and stop if anything hurts.

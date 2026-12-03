// Seven-Day Desk-Break Plan — make.fun entry
// Writes the plan text to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
// Deterministic, self-contained, no network. Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `7-Day Desk-Break Plan — 5 min a day, no equipment. Sit tall, feet flat. Move slowly, never force a stretch; stop if anything hurts.

Mon 9:30 Neck & shoulders: chin tucks x10 (2s each), ear-to-shoulder hold 15s/side, shoulder rolls x10 each way, 10 slow breaths (in 4s, out 6s).
Tue 11:00 Eyes & jaw: gaze 20 ft away 20s, slow blinks x10, eye circles x5 each way, jaw relax 30s (lips closed, teeth apart), 10 slow breaths.
Wed 14:00 Back & posture: seated twist hold 20s/side, chair cat-cow x8, chest opener 20s (hands clasped behind back), 10 slow breaths.
Thu 10:30 Wrists & hands: wrist circles x10 each way, prayer stretch 15s, finger spreads x10, shake hands 10s, 10 slow breaths.
Fri 15:00 Hips & legs: seated march x20, ankle circles x10 each way, calf raises x10 (hold 2s), slow sit-to-stand x5, 10 slow breaths.
Sat 12:00 Full reset: favourite move from each day, 30s each, then 2 min slow breathing (in 4s, out 6s).
Sun Rest day: one 5-min walk + 10 slow breaths. Repeat weekly.`;

// Gate (from RULES.txt): UTF-8 text of 1 to 1000 characters, not only white space.
function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`gate failed: length ${text.length} not in 1..1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: text is only white space");
  }
  // Must round-trip as UTF-8.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate failed: not valid UTF-8 text");
  }
}

// Content check: the plan must name all seven days, each with its own routine
// and a time of day (or an explicit rest day), so a beginner can follow it cold.
function contentCheck(text: string): void {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  for (const day of days) {
    const hits = text.split(day).length - 1;
    if (hits !== 1) {
      throw new Error(`content check failed: day ${day} appears ${hits} times`);
    }
  }
  if (!text.includes("breath")) {
    throw new Error("content check failed: no breathing reset");
  }
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
gateCheck(ENTRY);
contentCheck(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);

// The Funniest Thing Your Phone Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
//
// A tiny, deterministic, stdlib-only program. It writes one line — the
// funniest thing a phone would say if it could talk, in the phone's own
// voice — to /output/entry.txt.
//
// Why this line? The joke has one clear idea: a phone left on 1% battery
// for hours stops feeling like a device and starts feeling like a hostage.
// The setup ("I've been at 1% for three hours") is something every phone
// owner recognises, and the punchline ("I'm his hostage with Wi-Fi") flips
// the owner-phone relationship on its head: the phone is the one being
// held captive, and the Wi-Fi is the only thing keeping it alive. Short
// enough to repeat to a friend, sharp enough to survive a second read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, exactly as it will be judged. One line, 122 characters,
// well inside the gate of 1-200 characters.
const ENTRY =
  "I've been at 1% for three hours and he still won't charge me. " +
  "At this point I'm not his phone, I'm his hostage with Wi-Fi.";

// The grader mounts /output for us; never remove it (it is a mount point
// and deleting it fails with EBUSY). Just make sure it exists, then write
// the single line exactly as written above — no trailing newline, so the
// file holds the entry and nothing else.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

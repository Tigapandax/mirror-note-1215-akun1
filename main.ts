// thinking: A mirror note has to sound like a real person who lives with
// you, not a greeting card. "Favorite disaster" carries the warmth and the
// teasing in two words; the list mixes care (floss, breathe, text your mum)
// with the one habit only a housemate would know — rehearsing shower
// arguments — then lands soft with "Love you."
// thinking_revised: Replaced a generic "you're not behind, buy toothpaste"
// draft — warm but interchangeable with any motivational sticky note. The
// shower-arguments detail only works from someone who actually lives with
// this person, which is what makes the warmth feel earned instead of printed.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Morning, my favorite disaster: floss, breathe, text your mum, and please stop winning shower arguments against nobody. Love you.";

const length = [...entry].length;
if (length < 1 || length > 140) {
  throw new Error(`entry length ${length} outside gate 1-140`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${length} chars)`);

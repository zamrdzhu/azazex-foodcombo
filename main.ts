// azazex-foodcombo — Defend Your Weirdest Food Combo in One Line.
//
// The entry is a single line of text (under 200 characters) defending a
// strange food pairing. The program writes that line to /output/entry.txt
// and also prints it to stdout. It is fully deterministic: the same line,
// byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The gate allows 1 to 199 characters of UTF-8 text; this line is 138,
// so it passes with room to spare and stays one tight sentence.
const LINE =
  "Peanut butter and pickles: the pickle's sour crunch cuts the sticky richness, and the sandwich stops being a dare and starts being dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);

// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
// Angle: exactly three cheap ingredients, one exact trick (nut-brown
// butter, toss off the heat till glossy), a result you can almost taste.
// Writes one original line (1-160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Spaghetti slicked in nut-brown butter, showered with cracked black pepper, tossed off the heat till glossy — steakhouse silk for pennies.`;

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-160`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: all three ingredients named, trick stated.
for (const ing of ["Spaghetti", "butter", "black pepper", "off the heat"]) {
  if (!LINE.includes(ing)) throw new Error(`recipe lost: ${ing}`);
}
console.log("Voice check passed: three ingredients, one trick.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);

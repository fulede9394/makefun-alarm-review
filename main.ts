// A bedside review, poured into a file before the coffee kicks in.
//
// The blurb below is the whole entry: one line, written about one
// particular clock whose red digits glow through the dark and whose
// 6:30 shriek has never once taken a morning off.

import fs from "node:fs";
import path from "node:path";

const CAP = 140;

function blurbForTheSnoozeButton(): string {
  const stars = "Five stars:";
  const praise = "the red glow watches me sleep, the 6:30 shriek never misses,";
  const complaint =
    "and its snooze button lends me nine minutes at loan-shark rates.";
  return [stars, praise, complaint].join(" ");
}

function pickDestination(): string {
  // The grader mounts /output; on a laptop that path may not be ours
  // to write, so fall back to a folder beside this script.
  try {
    fs.mkdirSync("/output", { recursive: true });
    fs.accessSync("/output", fs.constants.W_OK);
    return "/output/entry.txt";
  } catch {
    const localDir = path.join(process.cwd(), "output");
    fs.mkdirSync(localDir, { recursive: true });
    return path.join(localDir, "entry.txt");
  }
}

function main(): void {
  const review = blurbForTheSnoozeButton();
  if (review.length === 0 || review.length > CAP) {
    throw new Error(`review is ${review.length} chars, cap is ${CAP}`);
  }
  if (review.includes("\n")) {
    throw new Error("a one-line review must stay on one line");
  }
  const destination = pickDestination();
  fs.writeFileSync(destination, review + "\n", "utf8");
  console.log(`wrote ${review.length} chars to ${destination}`);
}

main();

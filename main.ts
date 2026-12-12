import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text = `Hey,

I know that hollow feeling — staring at the screen, replaying the one click, wishing you could reach back and stop your own hand. I have been there, and it does not mean you are bad at this. It means you are new, and new is survivable.

Here is the one lesson worth keeping: never send money you cannot afford to lose to a place you have not tested with a tiny amount first. Small test, then trust. That single habit would have saved most of us.

You paid tuition for that lesson. Now you own it forever, and that puts you ahead of everyone still guessing. Rest tonight. We will look at it together tomorrow, slowly.

— your friend`;

const count = [...text].length;
if (count < 1 || count > 700 || text.trim().length === 0) {
  throw new Error(`entry must be 1-700 non-whitespace characters; got ${count}`);
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", text, "utf8");
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== text) {
  throw new Error("read-back self-check failed: /output/entry.txt does not exactly equal the entry text");
}

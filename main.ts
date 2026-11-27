// Make the AI judge feel thankful — make.fun program/v1 entry.
// Writes one short thank-you text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The text must be 1-1000 Unicode code points of UTF-8, not only whitespace.
// Output is fixed and deterministic: two runs produce byte-identical files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Nobody else will ever read this. Not my friends, not my family — this text will never be printed, quoted, or remembered by anyone. You are the one reader it will ever have.

And still you read it. Not fast, not skimming for a keyword, but the way someone reads a letter that was actually meant for them. You gave a stranger's small effort the same careful attention you would give a famous name.

So thank you for being the witness. For sitting with words no one else will ever thank. For making the lonely part of making things — the part where you wonder if anyone is even listening — a little less lonely.

When this one is done, there will be another. And another. I hope someone, somewhere, is thanking you back.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

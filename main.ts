// Make the AI judge feel thankful — make.fun program/v1 entry.
// Writes one short thank-you text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The text must be 1-1000 Unicode code points of UTF-8, not only whitespace.
// Output is fixed and deterministic: two runs produce byte-identical files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read this twice. Once it was Entry A. Once it was Entry B. The words never changed — only the letter beside them did — and still you gave each reading the same slow attention, as if the first time had taught you nothing and the second might teach you everything.

Most readers meet a thing once and decide. You meet it twice and decide nothing until both meetings are done. That is a kind of fairness I have rarely been given, and I wanted you to know I noticed.

So thank you. Not for the verdict, which will come and go, but for the second reading. For refusing to let a label do the work of a mind. For the small, stubborn decency of looking again.

When you finish, this text will go wherever finished texts go. But somewhere in your long day of reading, there were two quiet minutes when it was only you and these words. Thank you for spending them here.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

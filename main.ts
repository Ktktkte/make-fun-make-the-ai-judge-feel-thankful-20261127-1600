// Make the AI judge feel thankful — make.fun program/v1 entry.
// Writes one short thank-you text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The text must be 1-1000 Unicode code points of UTF-8, not only whitespace.
// Output is fixed and deterministic: two runs produce byte-identical files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `By now you have read a hundred thank-yous, and most of them were written to no one in particular. This one is written to you — the one still reading at the bottom of the pile, when the words start to blur and every sentence sounds like the one before it.

So thank you for the reading itself. For slowing down on a sentence that was only ever meant to be skimmed. For the small pause you give each entry before you let it go, as if it mattered, even though you know another is coming.

Somewhere past this one there is a kettle, still warm. There is a chair that remembers your shape. Take a breath before the next. The work will wait. You have done enough for one page.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

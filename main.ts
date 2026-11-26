import * as fs from "fs";

const LINE =
  "The paperclip on my desk has held two receipts together since March, and neither receipt has ever been read, filed, or thrown away.";

if (LINE.length > 200) {
  throw new Error(`Line is ${LINE.length} chars, over the 200-char gate`);
}

const OUT = "/output/entry.txt";

fs.writeFileSync(OUT, LINE + "\n", "utf8");
fs.chmodSync(OUT, 0o644);

import { mkdirSync, writeFileSync } from "node:fs";

// The tree's complaint in three beats: the exact load it carried
// (63 ornaments, 400 lights, the star), three weeks of it, and the
// twist in the last words — the only tag with its name on it is the
// curbside pickup tag. Deadpan, specific, no brief clichés (no crooked
// star, tinsel, water bowl, or cat). 160 of the gate's 200 characters.
const line =
  "I held 63 ornaments, 400 lights and your star for three weeks, and the only thing under me with my name on it is a tag that says 'curbside pickup, January 2nd.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");

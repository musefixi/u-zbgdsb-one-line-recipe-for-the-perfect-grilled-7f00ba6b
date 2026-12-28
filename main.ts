import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mayo outside, grated cheese inside, low heat, brief rest.
const line = "Coat the outsides of two 1/2-inch sourdough slices with mayo, layer 60g grated sharp cheddar and Gruyère, toast in a dry skillet on low 3 minutes per side, then rest 1 minute before slicing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);

// Entry for make.fun's "The Midnight Toast Recipe Contest"
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
// Writes one short toast recipe — one slice of bread, four ordinary
// pantry ingredients — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Hot-Honey Peanut Butter Toast

One thick slice of white bread, toasted until deep golden and shatter-crisp at the edges.
While it is still hot, spread 2 tablespoons smooth peanut butter on thick, so it turns glossy and melts down into the crumb.
Drizzle 1 tablespoon honey over the top, slow, so it pools in the corners.
Finish with a pinch of chilli flakes and a pinch of flaky sea salt — the heat wakes it up, the salt makes the sweet louder.
Sweet, salty, warm heat. Five minutes, no pan, no mess — eat it while the peanut butter is still melting.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");

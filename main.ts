// A luxury room scent from the kitchen cupboard: coffee and
// vanilla kept in balance by cardamom, orange peel and a pinch
// of salt, simmered gently and never worn on skin.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Velvet Cafe Simmer Pot (room scent only)",
  "You need: 500 ml water; 2 tbsp whole coffee beans, lightly crushed; 1 vanilla pod, split (or 2 tsp vanilla extract); 2 green cardamom pods, cracked; 1 strip of orange peel; 1 tsp brown sugar; a pinch of salt.",
  "1. Put everything except the extract in a small pan. 2. Simmer on the lowest heat, uncovered, for 20 minutes; never let it boil dry or leave it unattended. 3. Off the heat, stir in the extract if using. 4. Pour into a heatproof bowl in the room, or keep warm on the stove, topping up with water.",
  "Scent: warm espresso softened by creamy vanilla, with a bright orange-cardamom lift, like a quiet hotel lounge. Not for skin; no solvents.",
].join("\n");

const fitsGate = recipe.length >= 1 && recipe.length <= 800;
if (!fitsGate) throw new Error(`recipe must be 1-800 characters, got ${recipe.length}`);

// Honour the harness output directory when one is provided;
// the gate above keeps the recipe within 1-800 characters.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);

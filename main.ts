import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GOHU_RECIPE = "GOHU IKAN (Ternate, North Maluku) - serves 4, 20 minutes\nIngredients: 400 g fresh tuna, 2 cm cubes; 3 tbsp lime juice; 1 tsp salt; 3 tbsp coconut oil; 6 shallots, sliced thin; 10 bird's-eye chillies, sliced; 20 kemangi leaves; 2 tbsp kenari, pounded coarse\nSteps:\n1) Tuna: sea-smell, springs back pressed. Toss with lime, salt; rest 5 minutes till surface pales: acid outside, raw centre.\n2) Heat coconut oil on high about 1 minute, until shimmering, just smoking, nutty-smelling, not acrid; water flicked in must spit. Acrid: 10 seconds off heat.\n3) Pour over tuna at once: it must SIZZLE, kissing the surface opaque, centre red. No sizzle = oil too cool: reheat 20 seconds, pour again. No sizzle, no gohu.\n4) Fold in shallots, chillies, kemangi, kenari; taste: sour first, then hot, then nutty. Flat? 1 tsp more lime. Serve within 5 minutes with hot rice or kasbi rebus.\nFinish: cool, sea-sweet tuna, hot oil, lime, basil, kenari crunching - bright, nutty, alive; eat the moment it lands.\n";

const EXPECTED_RECIPE_BYTES = 991;

function assertRecipeWithinLimits(recipe: string): void {
  if (recipe.length < 1 || recipe.length > 1000) {
    throw new Error("recipe length outside 1..1000");
  }
  if (Buffer.byteLength(recipe, "utf8") !== EXPECTED_RECIPE_BYTES) {
    throw new Error("recipe byte count drifted from gohu v5");
  }
  if (!recipe.includes("SIZZLE")) {
    throw new Error("sizzle cue missing");
  }
}

function emitRecipe(recipe: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, recipe, { encoding: "utf8" });
  chmodSync(target, 0o644);
}

assertRecipeWithinLimits(GOHU_RECIPE);
emitRecipe(GOHU_RECIPE);

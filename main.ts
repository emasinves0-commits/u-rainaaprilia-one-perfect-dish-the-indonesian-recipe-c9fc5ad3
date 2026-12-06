import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `GOHU IKAN (Ternate, North Maluku) - serves 4, 20 minutes
Ingredients: 400 g fresh tuna, 2 cm cubes; 3 tbsp lime juice; 1 tsp salt; 3 tbsp coconut oil; 6 shallots, sliced thin; 10 bird's-eye chillies, sliced; 20 kemangi (lemon basil) leaves; 2 tbsp kenari, pounded coarse
Steps:
1) Tuna must smell of the sea, spring back when pressed. Toss with lime, salt; rest 5 minutes until surface pales - acid cures outside, centre raw.
2) Heat coconut oil on high about 1 minute, until shimmering, just smoking; a flick of water must spit.
3) Pour over tuna in one go: it must SIZZLE, kissing the surface opaque, centre fresh and red. No sizzle = oil too cool: reheat 20 seconds, pour again. No sizzle, no gohu.
4) Fold in shallots, chillies, kemangi, kenari; taste: sour first, then hot, then nutty. Serve within 5 minutes, with hot rice or kasbi rebus (boiled cassava).
Finish: cool, sea-sweet tuna, hot oil, lime, basil, kenari crunching between bites - bright, nutty, alive; eat it the moment it lands.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);

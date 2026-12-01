import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Miso Ramen: one instant pack, upgraded into a real bowl.
const ENTRY = [
  "Midnight Miso Ramen: one pack, ten minutes.",
  "Broth boost: 500 ml water, 1 tbsp white miso, 1 tsp soy sauce, 1 tsp sesame oil, 1 garlic clove, 1 cm ginger.",
  "Protein: 1 chicken thigh, sliced thin, or 100 g tofu, cubed.",
  "Vegetables: 2 spring onions sliced, 50 g mushrooms sliced, a handful of spinach.",
  "Egg: 1 egg, boiled 6 minutes, peeled, halved.",
  "Toppings: 1 tsp chilli oil, 1 tsp sesame seeds, 1 lime wedge.",
  "0:00 Boil 500 ml water, drop in the noodles, cook 3 minutes.",
  "3:00 Stir in miso, soy, sesame oil, garlic, ginger.",
  "4:00 Add the chicken, cook 3 minutes until no pink shows.",
  "7:00 Add mushrooms and spinach, cook 1 minute until wilted.",
  "8:00 Bowl it up, add the egg, spring onions, chilli oil and sesame.",
  "Variation 1, spicy: 1 tbsp gochujang at 3:00, skip the lime.",
  "Variation 2, cheesy: melt 30 g cheddar in at 7:00, skip the chilli oil.",
  "Tip 1: rinse the noodles 10 seconds for a cleaner broth.",
  "Tip 2: hold the sesame oil until the end so it stays bright.",
  "Tip 3: eat it at midnight, standing up.",
].join("\n");

const length = [...ENTRY].length;
if (length < 1 || length > 1000 || ENTRY.trim().length === 0) {
  console.error(`Entry must be 1-1000 characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

console.log(`Wrote ${[...ENTRY].length} characters to ${entryPath}.`);

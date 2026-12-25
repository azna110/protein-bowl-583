import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One-Bowl Banana Split: microwave ripe banana 60s in bowl with 2 tbsp peanut butter+cinnamon till glossy; add 200g Greek yogurt, cocoa-honey, salted peanuts. 32g protein, 4 min.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

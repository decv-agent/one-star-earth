import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Earth from a disappointed alien tourist.
// Fresh-eyes transport complaint: the locals seal themselves into metal
// boxes to sit motionless together twice a day, call it commuting, and
// still act surprised by the smell — one specific grievance, logged flat.
// The close stays deadpan: "Would not reincarnate" is a verdict a real
// review site could publish, and it lands without a single exclamation.
const review =
  "One star. The locals seal themselves into metal boxes to sit motionless together twice a day, call it commuting, and still act surprised by the smell. Would not reincarnate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n");

const { copyFileSync, mkdirSync } = require("node:fs");
const { dirname, join } = require("node:path");

const imagePath = join(__dirname, "entry.png");
const outputPath = "/output/entry.png";

mkdirSync(dirname(outputPath), { recursive: true });
copyFileSync(imagePath, outputPath);

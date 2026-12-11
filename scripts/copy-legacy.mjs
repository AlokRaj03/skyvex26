import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "dist");
const legacyPaths = [
  "core-team",
  "judges-and-mentors",
  "partners",
  "assets/accman-group-logo.jpeg",
  "assets/coding-thinker-logo.png",
  "assets/student-council-logo.png",
  "assets/tit-group-logo.png",
  "app.js",
  "event-data.js",
  "intro.js",
  "partners-data.js",
  "people-data.js",
  "people.css",
  "people.js",
  "styles.css",
];

mkdirSync(output, { recursive: true });

for (const path of legacyPaths) {
  const source = join(root, path);
  if (!existsSync(source)) continue;
  const destination = join(output, path);
  mkdirSync(dirname(destination), { recursive: true });
  cpSync(source, destination, { recursive: true, force: true });
}

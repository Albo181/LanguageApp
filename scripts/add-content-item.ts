import fs from "node:fs/promises";
import path from "node:path";

async function run() {
  const raw = process.argv.slice(2).join(" ");
  if (!raw) {
    console.error("Provide an exercise JSON object as argument.");
    process.exit(1);
  }

  const item = JSON.parse(raw);
  const file = path.join(process.cwd(), "data", "exercises.json");
  const current = JSON.parse(await fs.readFile(file, "utf8"));
  current.push(item);
  await fs.writeFile(file, JSON.stringify(current, null, 2));
  console.log(`Added item ${item.id}`);
}

run();

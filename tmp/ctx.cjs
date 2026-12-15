const fs = require("fs");
const h = fs.readFileSync(process.argv[2], "utf8");

const names = process.argv.slice(3);
for (const name of names) {
  const i = h.indexOf(name);
  if (i < 0) {
    console.log(`\n### ${name} not found`);
    continue;
  }
  const chunk = h.slice(i - 700, i + 900);
  const text = chunk
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]+>/g, " | ")
    .replace(/\s+/g, " ")
    .replace(/(\s*\|\s*)+/g, " | ");
  console.log(`\n### ${name}\n${text}`);
}

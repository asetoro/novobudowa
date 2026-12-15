const fs = require("fs");
const h = fs.readFileSync(process.argv[2], "utf8");
const needles = process.argv.slice(3);
for (const n of needles) {
  const i = h.indexOf(n);
  if (i < 0) {
    console.log(`\n### ${n}: not found`);
    continue;
  }
  const before = h.slice(Math.max(0, i - 1200), i);
  const text = before
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  console.log(`\n### ${n}\n...${text.slice(-700)}`);
}

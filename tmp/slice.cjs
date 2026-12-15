const fs = require("fs");
const h = fs.readFileSync(process.argv[2], "utf8");
const needle = process.argv[3];
const i = h.indexOf(needle);
if (i < 0) {
  console.log("not found");
  process.exit(1);
}
const chunk = h.slice(i - 200, i + 12000);
const out = chunk
  .replace(/<style[\s\S]*?<\/style>/g, "")
  .replace(/<script[\s\S]*?<\/script>/g, "")
  .replace(/srcset="[^"]*"/g, "")
  .replace(/sizes="[^"]*"/g, "")
  .replace(/class="[^"]*"/g, "")
  .replace(/style="[^"]*"/g, "")
  .replace(/\s+/g, " ");
console.log(out);

const fs = require("fs");
const h = fs.readFileSync(process.argv[2], "utf8");

const body = h
  .replace(/<head[\s\S]*?<\/head>/g, "")
  .replace(/<style[\s\S]*?<\/style>/g, "")
  .replace(/<script[\s\S]*?<\/script>/g, "")
  .replace(/<noscript[\s\S]*?<\/noscript>/g, "")
  .replace(/<[^>]+>/g, "\n")
  .replace(/&nbsp;/g, " ")
  .replace(/&amp;/g, "&")
  .replace(/&#8217;/g, "\u2019");

const lines = body
  .split("\n")
  .map((l) => l.trim())
  .filter(Boolean);

console.log(lines.join("\n"));

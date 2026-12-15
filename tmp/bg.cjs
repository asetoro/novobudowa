const fs = require("fs");
const h = fs.readFileSync(process.argv[2], "utf8");
const m = [...h.matchAll(/background-image:\s*url\((['"]?)([^'")]+)\1\)/g)].map((x) => x[2]);
console.log([...new Set(m)].join("\n"));

const fs = require("fs");

const file = process.argv[2];
const h = fs.readFileSync(file, "utf8");

const imgs = [...h.matchAll(/<img[^>]*>/g)].map((m) => m[0]);
const rows = imgs
  .map((t) => {
    const src = (t.match(/src="([^"]+)"/) || [])[1] || "";
    const alt = (t.match(/alt="([^"]*)"/) || [])[1] || "";
    return { src, alt };
  })
  .filter((r) => r.src && !/logo|barcod|dummy|transparent|plugins|\.svg/i.test(r.src));

console.log(JSON.stringify(rows, null, 2));

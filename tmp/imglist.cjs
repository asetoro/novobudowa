const fs = require("fs");
const h = fs.readFileSync(process.argv[2], "utf8");
const imgs = [...h.matchAll(/<img[^>]*>/g)].map((m) => m[0]);
const rows = imgs
  .map((t) => {
    const attr = (n) => (t.match(new RegExp(`${n}="([^"]*)"`)) || [])[1] || "";
    return { src: attr("src"), w: +attr("width"), h: +attr("height"), alt: attr("alt"), cls: attr("class") };
  })
  .filter((r) => r.src && !/logo|barcod|dummy|transparent|plugins|\.svg/i.test(r.src));

const uniq = [];
const seen = new Set();
for (const r of rows) {
  if (seen.has(r.src)) continue;
  seen.add(r.src);
  uniq.push(r);
}
for (const r of uniq) console.log(`${r.w}x${r.h}\t${r.alt || "-"}\t${r.src}`);

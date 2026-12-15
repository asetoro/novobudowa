const fs = require("fs");
const { execSync } = require("child_process");

fs.mkdirSync("tmp/pages", { recursive: true });
const urls = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const out = [];
for (const [name, url] of Object.entries(urls)) {
  const file = `tmp/pages/${name}.html`;
  try {
    execSync(`curl.exe -L -s "${url}" -o "${file}"`);
    const h = fs.readFileSync(file, "utf8");
    const imgs = [...h.matchAll(/<img[^>]*>/g)].map((m) => m[0]);
    const rows = imgs
      .map((t) => {
        const attr = (n) => (t.match(new RegExp(`${n}="([^"]*)"`)) || [])[1] || "";
        return { src: attr("src"), w: +attr("width"), h: +attr("height"), alt: attr("alt") };
      })
      .filter((r) => r.src && !/logo|barcod|dummy|transparent|plugins|\.svg/i.test(r.src));
    out.push({ name, rows });
  } catch (e) {
    out.push({ name, error: String(e) });
  }
}
fs.mkdirSync("tmp/pages", { recursive: true });
console.log(JSON.stringify(out, null, 1));

import { writeFileSync } from "node:fs";

const res = await fetch("https://novobudowa.pl/", {
  headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
});
const html = await res.text();
const match = html.match(
  /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/,
);
if (!match) {
  console.error("No __NEXT_DATA__ found");
  process.exit(1);
}
const data = JSON.parse(match[1]);
writeFileSync(
  new URL("../site-data.json", import.meta.url),
  JSON.stringify(data.props.pageProps, null, 2),
);
console.log("Saved", match[1].length, "bytes of JSON");

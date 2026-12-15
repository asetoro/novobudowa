import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = 3999;

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const target = url.searchParams.get("path");
  if (req.method !== "POST" || !target) {
    res.statusCode = 400;
    res.end("usage: POST /?path=relative/file.json");
    return;
  }
  const abs = path.resolve(process.cwd(), target);
  let body = "";
  req.setEncoding("utf8");
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    try {
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, body, "utf8");
      res.end(`ok ${body.length}`);
    } catch (error) {
      res.statusCode = 500;
      res.end(String(error));
    }
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`figma dump server on http://127.0.0.1:${PORT}`);
});

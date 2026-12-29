import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { resolve, extname, sep } from "node:path";

// Statik üretim çıktısını yalnızca yerel makinede önizle.
const root = resolve("out");
if (!existsSync(resolve(root, "index.html"))) {
  console.error("Önce npm run build komutunu çalıştırınız.");
  process.exit(1);
}
const mime = {
  ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8",
  ".css":"text/css; charset=utf-8", ".json":"application/json; charset=utf-8",
  ".txt":"text/plain; charset=utf-8", ".svg":"image/svg+xml",
  ".png":"image/png", ".woff2":"font/woff2", ".ico":"image/x-icon",
};
const port = Number(process.env.PORT || 3000);
createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url || "/", "http://localhost").pathname);
    let file = resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403); res.end(); return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file, "index.html");
    if (!existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404); res.end("Bulunamadı"); return;
    }
    res.writeHead(200, { "Content-Type":mime[extname(file)] || "application/octet-stream" });
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(400); res.end("Geçersiz istek");
  }
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));

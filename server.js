const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

function resolveFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]).replace(/\/+$/, "");
  const route = cleanPath === "" ? "/index.html" : cleanPath;
  const candidates = [
    route,
    `${route}.html`,
    path.join(route, "index.html")
  ];

  for (const candidate of candidates) {
    const filePath = path.normalize(path.join(root, candidate));
    if (filePath.startsWith(root) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      return filePath;
    }
  }

  return path.join(root, "index.html");
}

http.createServer((req, res) => {
  const filePath = resolveFile(req.url || "/");
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}).listen(port, () => {
  console.log(`Escala Engineering local site: http://localhost:${port}`);
});

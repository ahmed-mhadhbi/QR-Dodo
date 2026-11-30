import { createServer } from "node:http";
import { readFile, stat, watch } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const directory = path.join(root, "dist");
function rebuild() {
  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [path.join(root, "scripts/build.mjs")],
      { stdio: "inherit", windowsHide: true },
    );
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`Build failed: ${code}`)),
    );
    child.on("error", reject);
  });
}
await rebuild();
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".vcf": "text/vcard; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const pathname = decodeURIComponent(url.pathname);
    const file = path.resolve(
      directory,
      `.${pathname === "/" ? "/index.html" : pathname}`,
    );
    if (file !== directory && !file.startsWith(directory + path.sep)) {
      res.writeHead(403).end();
      return;
    }
    if (!(await stat(file)).isFile()) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type": mime[path.extname(file)] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end("Not found");
  }
});
server.listen(Number(process.env.PORT || 4173), "127.0.0.1", () =>
  console.log(`Local: http://localhost:${server.address().port}`),
);
if (!process.argv.includes("--production")) {
  let pending = false;
  let rebuildTimer;
  for (const file of ["index.html", "styles.css", "app.js", "business.json"]) {
    (async () => {
      for await (const event of watch(path.join(root, file))) {
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(async () => {
          if (pending) return;
          pending = true;
          try {
            await rebuild();
          } catch (error) {
            console.error(error.message);
          }
          pending = false;
        }, 150);
      }
    })().catch((error) => console.error(error.message));
  }
}

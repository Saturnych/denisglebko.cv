/**
 * Render EN/RU CV pages from `dist/` to PDFs in `public/` (and copy into `dist/`).
 * Run after `npm run build`. Used locally and in GitHub Actions before deploy.
 */
import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import {
  createReadStream,
  existsSync,
  statSync,
  copyFileSync,
  mkdirSync,
} from "node:fs";
import { join, extname, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const publicDir = join(root, "public");

const PDFS = [
  { path: "/", file: "Denis_Glebko_CV_EN.pdf" },
  { path: "/ru", file: "Denis_Glebko_CV_RU.pdf" },
] as const;

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

function resolveDistFile(urlPath: string): string | null {
  let pathname = decodeURIComponent(urlPath.split("?")[0] ?? "/");
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  if (pathname.endsWith("/")) pathname += "index.html";

  const direct = join(distDir, pathname);
  if (existsSync(direct) && statSync(direct).isFile()) return direct;

  if (!extname(pathname)) {
    const asHtml = join(distDir, `${pathname}.html`);
    if (existsSync(asHtml) && statSync(asHtml).isFile()) return asHtml;
    const asIndex = join(distDir, pathname, "index.html");
    if (existsSync(asIndex) && statSync(asIndex).isFile()) return asIndex;
  }

  return null;
}

function serve(req: IncomingMessage, res: ServerResponse): void {
  const file = resolveDistFile(req.url ?? "/");
  if (!file) {
    res.writeHead(404).end("Not found");
    return;
  }
  const type = MIME[extname(file).toLowerCase()] ?? "application/octet-stream";
  res.writeHead(200, { "Content-Type": type });
  createReadStream(file).pipe(res);
}

async function main(): Promise<void> {
  if (!existsSync(join(distDir, "index.html"))) {
    throw new Error(
      "dist/ is missing. Run `npm run build` before `npm run pdf`.",
    );
  }

  mkdirSync(publicDir, { recursive: true });

  const server = createServer(serve);
  await new Promise<void>((resolveListen) => {
    server.listen(0, "127.0.0.1", resolveListen);
  });
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Failed to bind local static server");
  }
  const base = `http://127.0.0.1:${address.port}`;

  const browser = await chromium.launch({
    headless: true,
  });

  try {
    for (const { path: pagePath, file } of PDFS) {
      const page = await browser.newPage();
      await page.emulateMedia({ media: "print" });
      await page.goto(`${base}${pagePath}`, {
        waitUntil: "networkidle",
      });
      await page.evaluate(() => {
        document.documentElement.setAttribute("data-theme", "dark");
      });
      // Give web fonts a beat after theme swap
      await new Promise((r) => setTimeout(r, 250));

      const outPublic = join(publicDir, file);
      await page.pdf({
        path: outPublic,
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
        margin: {
          top: "10mm",
          right: "10mm",
          bottom: "10mm",
          left: "10mm",
        },
      });

      const outDist = join(distDir, file);
      copyFileSync(outPublic, outDist);
      console.log(`Wrote ${file}`);
      await page.close();
    }
  } finally {
    await browser.close();
    await new Promise<void>((resolveClose, rejectClose) => {
      server.close((err) => (err ? rejectClose(err) : resolveClose()));
    });
  }
}

main().catch((err: unknown) => {
  console.error(err);
  process.exitCode = 1;
});

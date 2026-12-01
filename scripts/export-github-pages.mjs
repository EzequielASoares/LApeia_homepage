import { spawn } from "node:child_process";
import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const port = 4173;
const root = `http://127.0.0.1:${port}`;
const publicPath = "/LApeia_homepage";

const server = spawn(process.execPath, [
  "./node_modules/vinext/dist/cli.js",
  "start",
  "--hostname",
  "127.0.0.1",
  "--port",
  String(port),
], { stdio: "inherit" });

async function getPage(route) {
  let latestError;

  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const response = await fetch(`${root}${publicPath}${route}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    } catch (error) {
      latestError = error;
      await delay(200);
    }
  }

  throw latestError ?? new Error("Não foi possível iniciar a exportação estática.");
}

function addPublicPathToAssets(html) {
  return html
    .replaceAll('href="/images/', `href="${publicPath}/images/`)
    .replaceAll('src="/images/', `src="${publicPath}/images/`)
    .replaceAll('href="/favicon.svg"', `href="${publicPath}/favicon.svg"`)
    .replaceAll('href="/servicos/', `href="${publicPath}/servicos/`)
    .replaceAll('href="/#', `href="${publicPath}/#`)
    .replaceAll('href="/"', `href="${publicPath}/"`);
}

try {
  const homepageHtml = await getPage("/");
  const servicePageHtml = await getPage("/servicos/impressao-3d/");
  const statusPageHtml = await getPage("/servicos/impressao-3d/status/");

  await mkdir("dist/client", { recursive: true });
  // O build usa o basePath para criar os chunks em uma subpasta. O Pages já
  // aplica esse prefixo pela URL do repositório, então os assets precisam
  // ficar na raiz do artefato publicado.
  await rename("dist/client/LApeia_homepage/_next", "dist/client/_next");
  const cssDirectory = "dist/client/_next/static/css";
  const nextStaticImagePrefix = new RegExp(
    `url\\((["']?)(?:${publicPath})?/_next/static/images/`,
    "g",
  );
  for (const entry of await readdir(cssDirectory, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".css")) continue;
    const cssPath = path.join(cssDirectory, entry.name);
    const css = await readFile(cssPath, "utf8");
    await writeFile(
      cssPath,
      css
        .replace(
          nextStaticImagePrefix,
          `url($1${publicPath}/images/`,
        )
        .replace(
          /url\((["']?)\/images\//g,
          `url($1${publicPath}/images/`,
        ),
    );
  }
  const servicePageDirectory = "dist/client/servicos/impressao-3d";
  await mkdir(servicePageDirectory, { recursive: true });
  const statusPageDirectory = path.join(servicePageDirectory, "status");
  await mkdir(statusPageDirectory, { recursive: true });
  await writeFile("dist/client/index.html", addPublicPathToAssets(homepageHtml));
  await writeFile(
    path.join(servicePageDirectory, "index.html"),
    addPublicPathToAssets(servicePageHtml),
  );
  await writeFile(
    path.join(statusPageDirectory, "index.html"),
    addPublicPathToAssets(statusPageHtml),
  );
  console.log("GitHub Pages: página estática criada em dist/client/index.html");
} finally {
  server.kill("SIGTERM");
}

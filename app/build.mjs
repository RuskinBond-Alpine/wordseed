// Copies the website into www/, which Capacitor puts inside the iPhone app, and adds native.js.
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const here = new URL("./", import.meta.url), site = new URL("../", here), www = new URL("www/", here);
await rm(www, { recursive: true, force: true });
await mkdir(www);
for (const name of ["app.js", "words.js", "style.css", "text.css", "privacy.html", "licences.html", "fonts", "vendor"])
  await cp(new URL(name, site), new URL(name, www), { recursive: true });

const page = await readFile(new URL("index.html", site), "utf8"), first = '<script src="words.js"></script>';
if (!page.includes(first)) throw new Error("index.html no longer has " + first);
await writeFile(new URL("index.html", www), page.replace(first, '<script src="native.js"></script>\n' + first));

await build({ entryPoints: [fileURLToPath(new URL("native.js", here))], outfile: fileURLToPath(new URL("native.js", www)), bundle: true, format: "iife", target: "safari16.4" });

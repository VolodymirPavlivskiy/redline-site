// GitHub Pages fallback for routes that also have child routes.
//
// With trailingSlash: false, /apps/redline-confluence is exported as
// out/apps/redline-confluence.html, next to the folder out/apps/redline-confluence/
// (which holds docs.html). If a host resolves the folder before the .html file,
// /apps/redline-confluence would 404. Copying the page to <folder>/index.html
// makes the URL work either way. The canonical URL stays without a slash.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith("_")) continue; // _next and friends
      walk(full);
    } else if (entry.name.endsWith(".html") && !entry.name.startsWith("_")) {
      const folder = full.slice(0, -".html".length);
      const index = path.join(folder, "index.html");
      if (fs.existsSync(folder) && fs.statSync(folder).isDirectory() && !fs.existsSync(index)) {
        fs.copyFileSync(full, index);
        copied++;
        console.log(`postbuild: ${path.relative(out, full)} -> ${path.relative(out, index)}`);
      }
    }
  }
}

walk(out);
console.log(`postbuild: ${copied} folder index file(s) written`);

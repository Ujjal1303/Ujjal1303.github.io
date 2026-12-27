import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import App from "./.ssr/App.js";
const html = readFileSync("dist/index.html", "utf8");
mkdirSync("dist/visionscreen", { recursive: true });
for (const study of [false, true]) {
  const content = study
    ? html
        .replaceAll(
          "Ujjal Vowmick | AI & Machine Learning Research",
          "VisionScreen Pro | Ujjal Vowmick",
        )
        .replace(
          /<meta\s+name="description"[^>]*>/,
          '<meta name="description" content="A preliminary eye screening prototype with adaptive letter testing, UV1 and HybridUV2. Explore its interface and internal validation."/>',
        )
    : html;
  writeFileSync(
    study ? "dist/visionscreen/index.html" : "dist/index.html",
    content.replace("<!--portfolio-->", () =>
      renderToString(createElement(App, { study })),
    ),
  );
}

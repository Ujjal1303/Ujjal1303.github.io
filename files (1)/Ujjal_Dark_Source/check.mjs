import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
if (!process.argv[2]) {
  for (const screen of ["1440", "768", "390"]) {
    for (const path of ["/", "/visionscreen/"]) {
      const test = spawnSync(process.execPath, ["check.mjs", screen, path], {
        stdio: "inherit",
      });
      assert.equal(test.status, 0);
    }
  }
  process.exit(0);
}
const width = Number(process.argv[2]),
  route = process.argv[3];
const { window: w } = new JSDOM(
  readFileSync("dist" + route + "index.html", "utf8"),
  { url: "https://test.local" + route, pretendToBeVisual: true },
);
const failures = [];
console.error = (...msg) => failures.push(msg.join(" "));
const media = (query) => ({
  matches: query.includes("reduced-motion") && width === 390,
  addListener() {},
  addEventListener() {},
  removeListener() {},
  removeEventListener() {},
});
w.matchMedia = media;
w.innerWidth = width;
const noop = () => {};
const context = new Proxy({}, { get: () => noop });
w.HTMLCanvasElement.prototype.getContext = () => context;
class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.assign(globalThis, {
  window: w,
  document: w.document,
  innerHeight: 900,
  requestAnimationFrame: w.requestAnimationFrame.bind(w),
  cancelAnimationFrame: w.cancelAnimationFrame.bind(w),
  devicePixelRatio: 1,
  Element: w.Element,
  Node: w.Node,
  HTMLElement: w.HTMLElement,
  SVGElement: w.SVGElement,
  location: w.location,
  MutationObserver: w.MutationObserver,
  matchMedia: media,
  localStorage: w.localStorage,
  IntersectionObserver: Observer,
  ResizeObserver: Observer,
});
w.HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
w.HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new w.Event("close"));
};
const q = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const tick = () => new Promise((r) => setTimeout(r, 35));
const click = async (el) => {
  assert(el);
  el.click();
  await tick();
};
const ids = all("[id]").map((el) => el.id);
assert.equal(ids.length, new Set(ids).size);
for (const a of all("a[href],img[src],script[src],link[href]")) {
  const u = new URL(a.href || a.src);
  if (u.origin !== w.location.origin) continue;
  assert(existsSync("dist" + u.pathname), u.href);
  if (u.hash && u.pathname === route)
    assert(ids.includes(u.hash.slice(1)), u.href);
}
for (const id of [
  "9911348",
  "9912138",
  "9914589",
  "AWS_Aca",
  "DIU",
  "Ujjal_Vowmick_CV",
]) {
  assert.equal(
    readFileSync("dist/" + id + ".pdf")
      .subarray(0, 4)
      .toString(),
    "%PDF",
  );
}
await import("./dist" + q("script[type=module]").getAttribute("src"));
await tick();
await tick();
await click(q(".theme"));
assert(document.documentElement.classList.contains("light"));
await click(q(".theme"));
assert(!document.documentElement.classList.contains("light"));
await click(q(".toggle"));
assert(q("nav.open"));
q(".toggle").dispatchEvent(
  new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
);
await tick();
assert(!q("nav.open"));
for (const summary of all("summary")) {
  const details = summary.parentNode,
    old = details.open;
  await click(summary);
  assert.notEqual(details.open, old);
  await click(summary);
}
assert(q("a[download]").href.endsWith("Ujjal_Vowmick_CV.pdf"));
await click(q(".address button"));
assert(q("footer [role=status]").textContent.length > 0);
if (route === "/") {
  const portrait = q(".portraitButton img");
  assert.equal(portrait.getAttribute("src"), "/ujjal.webp");
  assert.deepEqual([portrait.width, portrait.height], [1268, 1241]);
  await click(q(".portraitButton"));
  assert(q("dialog.largePhoto[open]"));
  await click(q(".dismiss"));
  assert(!q("dialog.largePhoto[open]"));
  for (const word of [
    "SSC · Science · 2019",
    "HSC · Science · 2021",
    "GradeEye",
    "VisionScreen Pro",
    "FloodSOS",
  ])
    assert(document.body.textContent.includes(word));
  for (const [i, n] of [
    [1, 3],
    [2, 3],
    [0, 6],
  ]) {
    await click(all("#projects .filters button")[i]);
    assert.equal(all("#projects .card").length, n);
  }
  for (const card of all("button.card")) {
    await click(card);
    assert(q("dialog[open]"));
    assert.equal(
      q("dialog h2").textContent,
      card.querySelector("h3").textContent,
    );
    if (q("dialog.full"))
      assert(existsSync("dist" + new URL(q("dialog .btn").href).pathname));
    await click(q(".close"));
    assert(!q("dialog[open]"));
  }
  for (const [i, n] of [
    [1, 4],
    [2, 1],
    [3, 1],
    [0, 6],
  ]) {
    await click(all("#credentials .filters button")[i]);
    assert.equal(all("#credentials .card").length, n);
  }
  const input = q("input");
  for (const term of ["9911348", "unknown"]) {
    Object.getOwnPropertyDescriptor(
      w.HTMLInputElement.prototype,
      "value",
    ).set.call(input, term);
    input.dispatchEvent(new w.Event("input", { bubbles: true }));
    await tick();
    assert.equal(all("#credentials .card").length, term === "unknown" ? 0 : 1);
  }
  await click(q("#credentials [role=status] button"));
  assert.equal(all("#credentials .card").length, 6);
} else {
  for (const btn of all("#interface button")) {
    await click(btn);
    assert(existsSync("dist" + new URL(q(".figure").href).pathname));
  }
  assert.equal(
    all(".bars b").filter((b) => b.textContent === "91.75%").length,
    3,
  );
  for (const btn of all("#results button")) {
    await click(btn);
    for (const option of all("option")) {
      q("select").value = option.value;
      q("select").dispatchEvent(new w.Event("change", { bubbles: true }));
      await tick();
      assert.equal(q(".bars b").textContent, option.value);
      assert(!q(".bars").textContent.includes("NaN"));
    }
  }
}
assert.deepEqual(failures, []);
console.log(route, width, "DOM tests passed");
process.exit(0);

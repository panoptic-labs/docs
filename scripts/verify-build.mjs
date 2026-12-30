import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { load } from "cheerio";
import incident from "../src/data/incident.cjs";

const home = load(
  await readFile(new URL("../build/index.html", import.meta.url), "utf8"),
);
const headline = home("main h1");
assert.equal(headline.length, 1);
for (const element of headline.parents().addBack().toArray()) {
  assert.doesNotMatch(
    home(element).attr("style") ?? "",
    /(?:^|;)\s*(?:opacity\s*:\s*0(?:\.0+)?|display\s*:\s*none|visibility\s*:\s*hidden)\s*(?:;|$)/i,
    "Homepage headline must be visible before JavaScript loads",
  );
}

for (const link of home('link[rel="stylesheet"]').toArray()) {
  const href = home(link).attr("href");
  if (!href?.startsWith("/assets/css/")) continue;
  const css = await readFile(
    new URL(`../build${href}`, import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(
    css,
    /@font-face\s*\{[^}]*data:/,
    "Font files must not be embedded in render-blocking CSS",
  );
}

const intro = load(
  await readFile(
    new URL("../build/docs/intro/index.html", import.meta.url),
    "utf8",
  ),
);
const video = intro("video");
assert.equal(video.attr("preload"), "none");
assert.equal(video.attr("poster"), "/img/panoptic-intro-poster.webp");
assert.equal(video.attr("width"), "1920");
assert.equal(video.attr("height"), "1080");
const poster = await readFile(
  new URL("../build/img/panoptic-intro-poster.webp", import.meta.url),
);
assert.ok(poster.length < 20_000, "Intro poster must stay lightweight");

const source = await readFile(
  new URL("../static/llms.txt", import.meta.url),
  "utf8",
);
const built = await readFile(
  new URL("../build/llms.txt", import.meta.url),
  "utf8",
);
assert.equal(source, built, "Built llms.txt differs from source");
let checked = 0;
for (const match of source.matchAll(/\[[^\]]+\]\((https:\/\/[^)]+)\)/g)) {
  const url = new URL(match[1]);
  if (url.origin !== "https://panoptic.xyz") continue;
  assert.ok(url.pathname.endsWith(".md"), `Expected Markdown URL: ${url}`);
  const markdown = await readFile(
    new URL(`../build${url.pathname}`, import.meta.url),
    "utf8",
  );
  assert.match(markdown, /^# /m, `Missing Markdown title: ${url}`);
  const route = url.pathname.slice(0, -3);
  const html = await readFile(
    new URL(`../build${route}/index.html`, import.meta.url),
    "utf8",
  );
  assert.ok(html.includes("<article"), `Missing article for ${url.pathname}`);
  if (url.hash) {
    assert.ok(
      html.includes(`id="${url.hash.slice(1)}"`),
      `Missing fragment ${url}`,
    );
    assert.ok(
      markdown.includes(`<a id="${url.hash.slice(1)}"></a>`),
      `Missing Markdown fragment ${url}`,
    );
  }
  checked++;
}
console.log(
  `Verified llms.txt and ${checked} built documentation destinations.`,
);

if (incident.isEmergencyShutdown) {
  await verifyShutdown();
} else {
  await import("./verify-earn.mjs");
}

async function verifyShutdown() {
  const build = new URL("../build/", import.meta.url);
  const pages = (await readdir(build, { recursive: true })).filter((file) =>
    file.endsWith(".html"),
  );
  let earnPages = 0;
  for (const file of pages) {
    const html = await readFile(new URL(file, build), "utf8");
    assert.doesNotMatch(
      incident.isEmergencyWithdraw
        ? html.replaceAll(`href="${incident.portfolioUrl}"`, "")
        : html,
      /\b(?:href|src)=["'](?:https?:)?\/\/app\.panoptic\.xyz\b/i,
      `Active app link in ${file}`,
    );
    if (file !== "index.html" && !file.startsWith("earn/")) continue;
    if (file.startsWith("earn/")) earnPages++;
    const page = load(html);
    const notice = page("main [data-incident-notice]");
    assert.equal(notice.length, 1, file);
    if (file !== "index.html") {
      assert.equal(page("main").children().length, 1, file);
    }
    if (incident.isEmergencyWithdraw) {
      assert.equal(page("main h1").text(), incident.withdrawalTitle, file);
      assert.equal(
        page("main a").first().attr("href"),
        incident.portfolioUrl,
        file,
      );
      assert.equal(
        page("header a").filter(
          (_, a) => page(a).attr("href") === incident.portfolioUrl,
        ).length,
        1,
        file,
      );
    } else {
      assert.equal(page("main h1").text(), incident.title, file);
      assert.equal(page("header button:disabled").text(), "Launch App", file);
    }
    assert.deepEqual(
      notice
        .find("p")
        .toArray()
        .map((paragraph) => page(paragraph).text()),
      incident.isEmergencyWithdraw
        ? [incident.withdrawalDescription, incident.background]
        : [incident.description, ...incident.paragraphs],
      file,
    );
    if (incident.isEmergencyWithdraw) {
      assert.equal(
        notice.find(`a[href="${incident.postMortemUrl}"]`).length,
        1,
        file,
      );
    } else {
      const updateLink = notice.find("p a");
      assert.equal(updateLink.length, 1, file);
      assert.equal(updateLink.attr("href"), incident.updateUrl, file);
      assert.equal(updateLink.text(), "security incident", file);
    }
    assert.equal(page('iframe, a[href^="/earn"]').length, 0, file);
  }
  assert.equal(earnPages, 48);
  console.log(
    `Verified shutdown on home and ${earnPages} Earn pages and checked ${pages.length} pages for app links.`,
  );
}

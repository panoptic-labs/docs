import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { load } from "cheerio";

const home = load(
  await readFile(new URL("../build/index.html", import.meta.url), "utf8"),
);
const headline = home(".hero-content h1");
assert.equal(headline.length, 1);
assert.match(headline.text(), /earn yield/i);
assert.equal(home('.hero-content a[href="/earn"]').length, 1);
const appOrigin = new URL(
  process.env.EARN_APP_ORIGIN || "https://app.panoptic.xyz",
).origin;
const simulator = home(".hero-preview iframe");
assert.equal(simulator.length, 1);
assert.equal(simulator.attr("loading"), "eager");
const preview = new URL(simulator.attr("src"));
assert.equal(preview.origin, appOrigin);
assert.equal(preview.pathname, "/earn-preview/index.html");
assert.equal(preview.searchParams.get("market"), "hype-unichain");
assert.equal(preview.searchParams.get("action"), "explore");
assert.ok(home(`head link[rel="preconnect"][href="${appOrigin}"]`).length);
assert.equal(
  home(".hero-preview section a").attr("href"),
  appOrigin + "/earn/hype/usdc",
);
for (const element of headline.parents().addBack().toArray()) {
  assert.doesNotMatch(
    home(element).attr("style") ?? "",
    /(?:^|;)\s*(?:opacity\s*:\s*0(?:\.0+)?|display\s*:\s*none|visibility\s*:\s*hidden)\s*(?:;|$)/i,
    "Homepage headline must be visible before JavaScript loads",
  );
}
const updateImages = home(".recent-updates img");
assert.ok(updateImages.length, "Missing recent update images");
for (const image of updateImages.toArray()) {
  assert.equal(
    home(image).attr("loading"),
    "lazy",
    "Below-the-fold update images must not compete with the hero",
  );
  const src = home(image).attr("src");
  if (src?.startsWith("/img/generated/recent-updates/")) {
    assert.ok(home(image).attr("srcset"), "Missing responsive image variants");
    assert.ok(home(image).attr("width"), "Missing thumbnail width");
    assert.ok(home(image).attr("height"), "Missing thumbnail height");
    const thumbnail = await readFile(
      new URL(`../build${src}`, import.meta.url),
    );
    assert.ok(
      thumbnail.length < 50_000,
      "Default thumbnail must stay lightweight",
    );
  }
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

const assets = JSON.parse(
  await readFile(new URL("../src/data/earn-assets.json", import.meta.url)),
);
const sitemapText = await readFile(
  new URL("../build/sitemap.xml", import.meta.url),
  "utf8",
);
const tradeLinks = new Set();
const headings = new Set();
const descriptions = new Set();
assert.equal(assets.length, 34);
assert.equal(assets.flatMap((asset) => asset.markets).length, 53);
for (const asset of assets) {
  const route = "/earn/" + asset.slug;
  const canonical = "https://panoptic.xyz" + route;
  const page = load(
    await readFile(
      new URL("../build" + route + "/index.html", import.meta.url),
    ),
  );
  const market = asset.markets.find((item) => item.id === asset.defaultMarket);
  assert.equal(page("h1").length, 1, route);
  const heading = page("h1").text();
  const description = page('meta[name="description"]').attr("content");
  assert.ok(heading && !headings.has(heading), route);
  assert.ok(description && !descriptions.has(description), route);
  headings.add(heading);
  descriptions.add(description);
  assert.equal(page('link[rel="canonical"]').attr("href"), canonical);
  const question = `Can I trade ${asset.slug.toUpperCase()} options?`;
  const options = page("main h2").filter(
    (_, heading) => page(heading).text() === question,
  );
  assert.equal(options.length, 1, route);
  assert.equal(
    options.parent().find("a").attr("href"),
    appOrigin + market.tradeHref,
  );
  assert.equal(page("main details").length, 3);
  for (const answer of page("main details").toArray()) {
    assert.ok(page(answer).find("p").text().trim());
  }
  for (const item of asset.markets) {
    const chain = item.network.replace(/ Chain$/, "").toLowerCase();
    const trade = new URL(item.tradeHref, appOrigin);
    assert.equal(trade.origin, appOrigin);
    assert.equal(trade.pathname, `/trade/${chain}/`, item.id);
    assert.match(trade.searchParams.get("tokenId"), /^0x[0-9a-f]{1,16}$/i);
    assert.match(trade.searchParams.get("pp"), /^0x[0-9a-f]{40}$/i);
    assert.ok(!tradeLinks.has(trade.href), item.id);
    tradeLinks.add(trade.href);
    assert.ok(
      page("main li")
        .text()
        .includes(item.base + "/" + item.quote + " on " + item.network),
      item.id,
    );
  }
  assert.equal(page(`main a[href$="${market.href}"]`).length, 1);
  assert.equal(page('main a[href="#method"]').length, 1);
  assert.equal(page("#method").length, 1);
  assert.equal(
    page('meta[property="og:image"]').attr("content"),
    "https://panoptic.xyz" + asset.image,
  );
  const image = await readFile(
    new URL("../build" + asset.image, import.meta.url),
  );
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  verifyEarnMetadata(page, canonical);
}

function verifyEarnMetadata(page, canonical) {
  assert.ok(sitemapText.includes(`<loc>${canonical}</loc>`), canonical);
  for (const meta of page(
    'meta[name="robots"], meta[name="googlebot"]',
  ).toArray()) {
    assert.doesNotMatch(
      page(meta).attr("content") ?? "",
      /noindex|nofollow|none/i,
    );
  }
  assert.equal(page('link[rel="canonical"]').length, 1, canonical);
  assert.equal(page('meta[property="og:url"]').attr("content"), canonical);
  assert.equal(page("title").length, 1);
  assert.equal(
    page('meta[property="og:title"]').attr("content"),
    page("title").text(),
  );
  const image = page('meta[property="og:image"]').attr("content");
  assert.ok(image.startsWith("https://panoptic.xyz/img/"), canonical);
  assert.equal(page('meta[name="twitter:image"]').attr("content"), image);
  assert.ok(page('meta[property="og:image:alt"]').attr("content"));
  assert.ok(page('meta[name="twitter:image:alt"]').attr("content"));
  assert.ok(page('nav[aria-label="Breadcrumb"] [aria-current="page"]').length);
  if (!canonical.endsWith("/methodology")) {
    assert.ok(page('main a[href="/earn/methodology"]').length, canonical);
  }
  const graph = page('script[type="application/ld+json"]')
    .toArray()
    .flatMap((element) => JSON.parse(page(element).html())["@graph"] ?? []);
  const web = graph.find((item) => item["@type"] === "WebPage");
  const crumbs = graph.find((item) => item["@type"] === "BreadcrumbList");
  assert.equal(web.url, canonical);
  assert.equal(web.image, image);
  assert.equal(
    web.description,
    page('meta[name="description"]').attr("content"),
  );
  assert.equal(web.breadcrumb["@id"], crumbs["@id"]);
  assert.equal(crumbs.itemListElement.at(-1).item, canonical);
  assert.deepEqual(
    crumbs.itemListElement.map((item) => item.name),
    page('nav[aria-label="Breadcrumb"] a, nav[aria-label="Breadcrumb"] span')
      .toArray()
      .map((element) => page(element).text()),
  );
}
console.log(`Verified ${assets.length} static Earn pages and market links.`);

const guides = JSON.parse(
  await readFile(new URL("../src/data/earn-guides.json", import.meta.url)),
);
assert.equal(guides.filter((guide) => guide.network).length, 7);
assert.equal(guides.length, 12);
const readEarn = async (route) => {
  const html = new URL("../build" + route + "/index.html", import.meta.url);
  const page = load(await readFile(html));
  assert.equal(page("h1").length, 1, route);
  assert.equal(
    page('link[rel="canonical"]').attr("href"),
    "https://panoptic.xyz" + route,
  );
  assert.equal(
    page("header .header__nav, header .mobile-button").length,
    0,
    route,
  );
  if (route !== "/earn") {
    assert.ok(
      page('nav[aria-label="Breadcrumb"] a[href="/earn"]').length,
      route,
    );
  }
  verifyEarnMetadata(page, "https://panoptic.xyz" + route);
  return page;
};
const landing = await readEarn("/earn");
assert.equal(landing("main details").length, 3);
assert.equal(landing("main dl").length, 4);
for (const asset of assets) {
  assert.equal(landing(`#directory a[href="/earn/${asset.slug}"]`).length, 1);
}
for (const guide of guides) {
  const path = (guide.network ? "/earn/network/" : "/earn/") + guide.slug;
  assert.equal(landing(`main a[href="${path}"]`).length, 1);
  const page = await readEarn(path);
  assert.equal(page("h1").text(), guide.question);
  const expected = assets.flatMap((asset) =>
    asset.markets
      .filter((item) =>
        guide.network
          ? item.network === guide.name
          : asset.category === guide.slug,
      )
      .map(
        (item) =>
          "/earn/" +
          asset.slug +
          (item.id === asset.defaultMarket ? "" : "?market=" + item.id),
      ),
  );
  assert.ok(expected.length, path);
  for (const href of expected) {
    assert.equal(page(`main a[href="${href}"]`).length, 1, path + " " + href);
  }
}
console.log("Verified Earn directory, guide coverage and sitemap inclusion.");

const method = await readEarn("/earn/methodology");
assert.match(method("main").text(), /101\.4% In-range APR/);
assert.ok(method('main a[href="/earn"]').length);
assert.ok(method('main a[href="/earn/hype"]').length);
console.log("Verified methodology and metadata for all 48 Earn routes.");

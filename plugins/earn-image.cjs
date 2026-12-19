const path = require("node:path");
const sharp = require("sharp");
const assets = require("../src/data/earn-assets.json");
const { isEmergencyShutdown } = require("../src/data/incident.cjs");

const guides = require("../src/data/earn-guides.json");

const logos = new Map([
  ["hype", "earn-hype.jpg"],
  ["btc", "coins/wbtc.png"],
  ["eth", "coins/eth.png"],
  ["bnb", "coins/bnb.png"],
  ["aave", "coins/aave.png"],
  ["uni", "coins/uni.png"],
]);

const reserved = [
  "crypto",
  "defi",
  "gold",
  "stocks",
  "etfs",
  "network",
  "methodology",
];

module.exports = function earnPages({ siteDir }) {
  return {
    name: "earn-pages",
    async contentLoaded({ actions }) {
      function addEarnRoute(path, component) {
        actions.addRoute({
          path,
          exact: true,
          component: isEmergencyShutdown
            ? "@site/src/components/IncidentUpdate.js"
            : component,
        });
      }

      const routes = new Set(["/earn", "/earn/methodology"]);
      for (const guide of guides) {
        const route =
          (guide.network ? "/earn/network/" : "/earn/") + guide.slug;
        if (routes.has(route)) throw new Error("Duplicate " + route);
        routes.add(route);
      }
      for (const route of routes) {
        addEarnRoute(
          route,
          route === "/earn/methodology"
            ? "@site/src/components/earn/Methodology.js"
            : "@site/src/components/earn/Discovery.js",
        );
      }
      const seen = new Set(reserved);
      const markets = new Set();
      for (const asset of assets) {
        const { slug, defaultMarket } = asset;
        if (!/^[a-z0-9]+$/.test(slug) || seen.has(slug))
          throw new Error("Invalid or duplicate Earn slug " + slug);
        seen.add(slug);
        if (!asset.markets.some((item) => item.id === defaultMarket))
          throw new Error("Missing default for " + slug);
        for (const item of asset.markets) {
          if (markets.has(item.id)) throw new Error("Duplicate " + item.id);
          markets.add(item.id);
        }
        addEarnRoute("/earn/" + slug, "@site/src/components/earn/AssetPage.js");
      }
    },
    async postBuild({ outDir }) {
      for (const asset of assets) await renderImage(asset, siteDir, outDir);
    },
  };
};

async function renderImage(asset, siteDir, outDir) {
  const symbol = asset.slug.toUpperCase();
  const logo = logos.get(asset.slug);
  const market = asset.markets.find((item) => item.id === asset.defaultMarket);
  const file = (name) => path.join(siteDir, "static/img", name);
  const background =
    Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <rect width="1200" height="630" fill="#10101a"/>
        <rect x="782" width="255" height="630" fill="#2c1b55"/>
        <path d="M782 0V630M1037 0V630" stroke="#a882ff" stroke-width="3" stroke-dasharray="9 8"/>
        <path d="M672 474 C820 474 800 300 904 300 S1020 474 1200 474" fill="none" stroke="#ac87ff" stroke-width="9"/>
        <g font-family="sans-serif" fill="white">
          <text x="70" y="326" font-size="76" font-weight="bold">Earn on ${symbol}</text>
          <text x="74" y="400" font-size="41" fill="#c7b5ff">Perpetual covered calls</text>
          <text x="74" y="550" font-size="31">${market.base} / ${market.quote} · ${market.network}</text>
          <text x="910" y="174" text-anchor="middle" font-weight="bold" font-size="48">${logo ? "" : symbol}</text>
        </g></svg>`);
  const layers = [{ input: file("logo-mono-white.svg"), left: 76, top: 76 }];
  if (logo) {
    const token = await sharp(file(logo))
      .resize(144, 144)
      .composite([
        {
          input: Buffer.from(
            '<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144"><circle cx="72" cy="72" r="72"/></svg>',
          ),
          blend: "dest-in",
        },
      ])
      .png()
      .toBuffer();
    layers.push({ input: token, left: 838, top: 92 });
  }
  await sharp(background)
    .composite(layers)
    .png()
    .toFile(path.join(outDir, asset.image));
}

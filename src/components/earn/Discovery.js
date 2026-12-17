import React, { useState } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { AssetIcon, Pair, Network } from "./Icons";
import EarnLayout from "./EarnLayout";
import { directory, featured, primary, useEarnPreview } from "./useEarnPreview";
import guides from "../../data/earn-guides.json";
import caps from "../../data/earn-cap-order.json";
import { label } from "./Simulator";
import styles from "./discovery.module.css";

const assetPath = (asset) => "/earn/" + asset.slug;
const guidePath = (guide) => (guide.network ? "/earn/network/" : "/earn/") + guide.slug;
const tooltip = "Estimated annualized premium rate while the price is in your selected range. The rate changes with market conditions. Your total return also depends on the asset price, time in range and costs.";

function Card({ asset, quote, now }) {
  const market = primary(asset);
  const fresh = quote && now - quote.observed < 180000;
  const apr = fresh && now - quote.fees < 900000 && quote.apr !== "—" && quote.apr;
  const tip = label(market) + " · Weekly, medium width. " + tooltip;
  return (
    <Link className={styles.card} to={assetPath(asset)} title={tip}>
      <strong><AssetIcon market={market} />{asset.slug.toUpperCase()} <span aria-hidden="true">↗</span></strong>
      <span>{fresh ? quote.price : "—"} {market.quote}</span>
      <dl>
        <div><dt>IV</dt><dd>{fresh && quote.iv ? quote.iv + "%" : "—"}</dd></div>
        <div><dt>In-range APR</dt><dd>{apr ? apr + "%" : "—"}</dd></div>
      </dl>
      {apr && Number(apr) >= 1000 && <small>Annualized estimates can change rapidly.</small>}
      {quote && !fresh && <small>Last checked {new Date(quote.observed).toLocaleTimeString()}</small>}
    </Link>
  );
}

function GuideLinks({ network = false }) {
  return (
    <div className={styles.chips}>
      {guides.filter((guide) => Boolean(guide.network) === network).map((guide) =>
        <Link key={guide.slug} to={guidePath(guide)}>
          {network && <Network name={guide.name} />}{guide.name}
        </Link>
      )}
    </div>
  );
}

function Directory() {
  const [search, setSearch] = useState("");
  const matches = directory.filter((asset) => [
    asset.slug, ...asset.aliases, ...asset.markets.map(label),
  ].some((term) => term.toLowerCase().includes(search.trim().toLowerCase())));
  return (
    <section id="directory" className={styles.section}>
      <div className={styles.bar}>
        <h2>Find your asset</h2>
        <input type="search" aria-label="Search assets and markets" placeholder="Search Bitcoin, cbZEC, Ink…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <GuideLinks />
      <div className={styles.list}>
        {matches.map((asset) =>
          <Link key={asset.slug} to={assetPath(asset)}>
            <AssetIcon market={primary(asset)} />
            <div>
              <strong>{asset.slug.toUpperCase()}</strong>
              <span>{asset.name === asset.slug.toUpperCase() ? label(primary(asset)) : asset.name}</span>
            </div>
          </Link>
        )}
      </div>
      {!matches.length && <p role="status">No matching markets. <button onClick={() => setSearch("")}>Clear search</button></p>}
      <small>Featured assets first, then underlying crypto market cap from <a href={caps.source}>CoinGecko</a> on {caps.asOf.slice(0, 10)}. Other assets follow alphabetically.</small>
      <h3>Browse by network</h3>
      <GuideLinks network />
    </section>
  );
}

function Landing() {
  const { row, quotes, now, preview } = useEarnPreview();
  return (
    <EarnLayout className={styles.page + " " + styles.branded} title="Earn premium with perpetual covered calls" description="Preview a covered call on the tokens you own. Set your selling range and explore variable premium, conversion and downside risk without connecting a wallet.">
        <div ref={row}>
          <div className={styles.hero}>
            <h1>Earn premium on <em>your terms.</em></h1>
            {preview}
            <p className={styles.note}>Variable estimates. You give up gains above your range and remain exposed to losses below it. <Link to="/earn/methodology">How it works →</Link></p>
          </div>
          <section className={styles.section}>
            <div className={styles.bar}><h2>Featured assets</h2><a href="#directory">All assets ↓</a></div>
            <p>Weekly outlook · Medium range · Rates vary and apply only in range.</p>
            <div className={styles.cards}>
              {featured.map((item) => <Card key={item.slug} asset={item} quote={quotes[item.defaultMarket]} now={now} />)}
            </div>
          </section>
        </div>
        <section className={styles.section}>
          <h2>How it works</h2>
          <ol className={styles.steps}>
            <li><strong>Choose a market</strong>Match the token and network in your wallet. The second token is what you receive.</li>
            <li><strong>Set your range</strong>Enter an amount and compare the estimated premium with the upside you would give up.</li>
            <li><strong>Review in the app</strong>Check refreshed terms, costs and eligibility before deciding whether to open a position.</li>
          </ol>
        </section>
        <Directory />
        <section className={styles.section}>
          <h2>Before you start</h2>
          <p><Link to="/earn/methodology">How Panoptic estimates earnings and probabilities →</Link></p>
          <details><summary>What does in-range APR measure?</summary><p>{tooltip}</p></details>
          <details><summary>What if the price passes my upper bound?</summary><p>Your position holds the quote token. Conversion happens throughout the range, so the effective sale price is below the upper bound. A reversal can shift the balance back while the call stays open.</p></details>
          <details><summary>Does the call expire in seven days?</summary><p>No. Seven days is the weekly preview horizon. Perpetual covered calls have no scheduled expiry.</p></details>
        </section>
    </EarnLayout>
  );
}

function Guide({ guide }) {
  const rows = directory.flatMap((asset) => {
    if (!guide.network && asset.category !== guide.slug) return [];
    return asset.markets.filter((market) => !guide.network || market.network === guide.name)
      .map((market) => ({ asset, market }));
  });
  return (
    <EarnLayout className={styles.page + " " + styles.branded} title={guide.name + " covered calls and selling ranges"} description={guide.answer} label={guide.name}>
        <div className={styles.guide}>
          <div>
            <small className={styles.kicker}>{guide.network && <Network name={guide.name} />}{guide.name}</small>
            <h1>{guide.question}</h1>
            <p>{guide.answer}</p>
            <h2>For example</h2>
            <p>{guide.example}</p>
            <Link to="/earn/methodology">How to read the estimates →</Link>
            <p className={styles.note}>{guide.note}</p>
          </div>
          <section className={styles.markets}>
            <h2>Choose a market</h2>
            {rows.map(({ asset, market }) =>
              <Link key={market.id} to={assetPath(asset) + (asset.defaultMarket === market.id ? "" : "?market=" + market.id)}>
                <Pair market={market} />
                <strong>{market.base} / {market.quote}</strong>
                <span className={styles.venue}>{!guide.network && <Network name={market.network} />}{market.network} ↗</span>
              </Link>
            )}
          </section>
        </div>
        <section className={styles.section}>
          <h2>Browse by {guide.network ? "asset type" : "network"}</h2>
          <GuideLinks network={!guide.network} />
          <p className={styles.note}>Premium varies. You can miss gains above your range and lose value below it. The trading app checks eligibility and current terms.</p>
        </section>
    </EarnLayout>
  );
}

export default function Discovery() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "");
  if (path === "/earn") return <Landing />;
  const guide = guides.find((item) => guidePath(item) === path);
  if (!guide) throw new Error("Unknown Earn guide");
  return <Guide guide={guide} />;
}

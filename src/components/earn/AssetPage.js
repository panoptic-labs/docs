import React from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useIsBrowser from "@docusaurus/useIsBrowser";
import Link from "@docusaurus/Link";
import EarnLayout from "./EarnLayout";
import { useHistory, useLocation } from "@docusaurus/router";
import assets from "../../data/earn-assets.json";
import { earnCopy } from "../../data/earn-copy";
import styles from "./asset.module.css";

import { Network, Pair } from "./Icons";
import MarketPicker from "./MarketPicker";
import { label, Simulator } from "./Simulator";
import guides from "../../data/earn-guides.json";

export default function AssetPage() {
  const { pathname, search } = useLocation();
  const history = useHistory();
  const { siteConfig } = useDocusaurusContext();
  const asset = assets.find((item) => pathname.replace(/\/$/, "") === "/earn/" + item.slug);
  if (!asset) throw new Error("Unknown Earn route");
  const requested = useIsBrowser() ? new URLSearchParams(search).get("market") : null;
  const market = asset.markets.find((item) => item.id === requested)
    ?? asset.markets.find((item) => item.id === asset.defaultMarket);
  const copy = earnCopy(asset, market);
  const category = guides.find((guide) => guide.slug === asset.category);
  const network = guides.find((guide) => guide.network && guide.name === market.network);
  const symbol = asset.slug.toUpperCase();
  return (
    <EarnLayout title={copy.title} description={copy.description} label={symbol}
      updated={copy.updated} image={asset.image} className={styles.page}>
        <div className={styles.columns}>
          <header>
            <MarketPicker
              assets={assets}
              asset={asset}
              market={market}
              onAsset={(next) => history.push("/earn/" + next.slug)}
              onMarket={({ id }) => {
                const params = new URLSearchParams(search);
                if (id === asset.defaultMarket) params.delete("market");
                else params.set("market", id);
                history.replace({ ...history.location, search: params.toString() });
              }}
            />
            <h1>{copy.heading}</h1>
            <p className={styles.lead}>{market.id === asset.defaultMarket ? copy.intro :
              `Preview a perpetual covered call on ${label(market)}. Choose what you would accept in ${market.quote} per ${market.base}. You can earn premium in range and give up upside beyond it.`}</p>
            <a href="#method">How earnings are estimated ↓</a>
          </header>
          <Simulator key={market.id} market={market} />
          <div className={styles.summary}>
            <section>
              <h2>What you hold</h2>
              <dl className={styles.outcomes}>
                <div><dt>Below range</dt><dd>{market.base}</dd></div>
                <div><dt>In range</dt><dd>{market.base} + {market.quote}</dd></div>
                <div><dt>Above range</dt><dd>{market.quote}</dd></div>
              </dl>
            </section>
            <section>
              <small>Example · {label(asset.markets.find((item) => item.id === asset.defaultMarket))}</small>
              <h2>{copy.scenario}</h2>
              <p>{copy.example}</p>
            </section>
          </div>
        </div>
        <div className={styles.guide}>
            <section id="method">
              <h2>How to read the preview</h2>
              <p>{copy.methodology}</p>
              <Link to="/earn/methodology">How Panoptic estimates earnings →</Link>
            </section>
            <section>
              <h2>Supported markets</h2>
              <p><Link to={"/earn/" + category.slug}>{category.name}</Link> · <Link to={"/earn/network/" + network.slug}><Network name={network.name} />{network.name} markets</Link></p>
              <ul>{asset.markets.map((item) => <li key={item.id}><Pair market={item} />{label(item)}</li>)}</ul>
              {asset.slug === "hype" && <a href="https://uniscan.xyz/token/0x15D0e0c55a3E7eE67152aD7E89acf164253Ff68d">Verify HYPE on Uniscan ↗</a>}
            </section>
        </div>
        <section className={styles.questions}>
          <h2>Can I trade {symbol} options?</h2>
          <p>
            Yes. You can buy or sell perpetual calls and puts on {label(market)}.
            Earn lets you sell a covered call against {market.base} you hold. In Trade, you can
            choose your own strikes and combine multiple options in one position.
          </p>
          <a href={siteConfig.customFields.earnAppOrigin + market.tradeHref}>
            Trade {symbol} options ↗
          </a>
        </section>
        <section className={styles.questions}>
          <h2>Questions about earning on {symbol}</h2>
          {copy.questions.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section className={styles.risks}>
          <h2>What risks should I consider?</h2>
          <p>{copy.risks}</p>
          <small>Panoptic team · Updated <time dateTime={copy.updated}>December 15, 2026</time></small>
        </section>
    </EarnLayout>
  );
}

import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import React, { useState } from "react";
import icons from "../../data/earn-icons.json";
import styles from "./icons.module.css";

const chains = {
  Ethereum: icons.ETH,
  Base: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/base/info/logo.png",
  Arbitrum: "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/arbitrum/info/logo.png",
  "BNB Chain": icons.BNB,
  Unichain: "https://icons.llamao.fi/icons/chains/rsz_unichain.jpg",
  Ink: "https://icons.llamao.fi/icons/chains/rsz_ink.jpg",
  "Robinhood Chain": "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/robinhoodchain/info/logo.png",
};

function Icon({ src, name }) {
  const [failed, setFailed] = useState("");
  return src && failed !== src ? (
    <img className={styles.icon} src={src} alt="" referrerPolicy="no-referrer"
      loading="lazy" onError={() => setFailed(src)} />
  ) : (
    <span aria-hidden="true" className={styles.badge}>{name.slice(0, 4)}</span>
  );
}

export function Network({ name }) {
  return <Icon src={chains[name]} name={name} />;
}

function RobinhoodToken({ symbol }) {
  const { siteConfig } = useDocusaurusContext();
  return (
    <svg className={styles.icon} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="#ccff00" />
      <image href={siteConfig.customFields.earnAppOrigin + "/robinhood-stock-token.png"}
        width="100" height="100" opacity="0.2" />
      <text x="50" y="52" dominantBaseline="central" textAnchor="middle"
        fill="#111609" stroke="#ccff00" strokeWidth="1.5" paintOrder="stroke"
        fontFamily="Arial, sans-serif" fontSize={symbol.length <= 3 ? 34 : 28}
        fontWeight="800" textLength={symbol.length > 4 ? 80 : undefined}
        lengthAdjust="spacingAndGlyphs">{symbol}</text>
    </svg>
  );
}

export function AssetIcon({ market }) {
  return market.network === "Robinhood Chain"
    ? <RobinhoodToken symbol={market.base} />
    : <Icon src={icons[market.base]} name={market.base} />;
}

export function Pair({ market }) {
  return (
    <span className={styles.pair}>
      <AssetIcon market={market} />
      <Icon src={icons[market.quote]} name={market.quote} />
    </span>
  );
}

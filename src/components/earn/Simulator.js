import React, { useEffect, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { useHistory, useLocation } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import assets from "../../data/earn-assets.json";
import styles from "./asset.module.css";

const markets = assets.flatMap((asset) => asset.markets);
const landingIds = markets.map(({ id }) => id).join(",");

export const label = (market) => market.base + "/" + market.quote + " on " + market.network;

function explorePath(id) {
  const asset = assets.find((item) => item.markets.some((market) => market.id === id));
  if (!asset) return undefined;
  return "/earn/" + asset.slug + (id === asset.defaultMarket ? "" : "?market=" + encodeURIComponent(id));
}

export function Simulator({ market, summaryId, onSummary }) {
  const landing = Boolean(onSummary);
  const history = useHistory();
  const { pathname } = useLocation();
  const home = landing && pathname === "/";
  const { siteConfig } = useDocusaurusContext();
  const origin = siteConfig.customFields.earnAppOrigin;
  const frame = useRef(null);
  const [height, setHeight] = useState(0);
  const [request, setRequest] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  useEffect(() => {
    if (!request || height) return;
    const timer = setTimeout(() => setTimedOut(true), 8000);
    return () => clearTimeout(timer);
  }, [request, height]);
  const ready = height > 0;
  useEffect(() => {
    if (ready && onSummary) {
      frame.current?.contentWindow?.postMessage(
        { type: "earn.summary.request", id: summaryId }, origin
      );
    }
  }, [ready, summaryId, onSummary, origin]);
  useEffect(() => {
    function receive({ source, origin: sender, data }) {
      if (source !== frame.current?.contentWindow || sender !== origin) return;
      if (landing && data?.type === "earn.select" && markets.some((item) => item.id === data.id)) {
        try {
          localStorage.setItem("panoptic.earn.selection", data.id);
        } catch {
          // Storage is optional in private browsing.
        }
        return;
      }
      if (data?.type === "earn.summary") {
        onSummary?.(data);
        return;
      }
      if (data?.type === "earn.height" && Number.isFinite(data.height) && data.height > 0) {
        setHeight(Math.max(landing ? 200 : 340, Math.min(3200, data.height)));
      }
      if (home) {
        if (data?.type === "earn.explore" || data?.type === "earn.review") {
          const destination = explorePath(data.id);
          if (destination) history.push(destination);
        }
        return;
      }
      if (data?.type !== "earn.review" || typeof data.path !== "string") return;
      const selected = landing ? markets.find((item) => item.id === data.id) : market;
      if (!selected) return;
      const path = selected.href.split("?")[0];
      if (!data.path.startsWith(path)) return;
      let target;
      try {
        target = new URL(data.path, origin);
      } catch {
        return;
      }
      const matches = data.path === selected.href ||
        (target.searchParams.get("handoff") === "1" &&
         target.searchParams.get("market") === selected.id);
      if (matches && target.origin === origin && target.pathname === path && !target.hash)
        window.location.assign(target.href);
    }
    window.addEventListener("message", receive);
    // The app can cache the HTML entry after its hashed assets have changed.
    setRequest(Date.now());
    return () => window.removeEventListener("message", receive);
  }, [origin, market, landing, onSummary, home, history]);
  return (
    <section className={styles.simulator} aria-label={landing ? "Covered call preview" : `Preview your ${market.base} covered call`}>
      {request > 0 && (
        <iframe
          key={request}
          ref={frame}
          title={landing ? "Covered call simulator" : market.base + " covered call simulator and price history"}
          src={origin + "/earn-preview/index.html?market=" + market.id + (onSummary ? "&surface=landing&markets=" + landingIds : "") + (home ? "&action=explore" : "") + "&load=" + request}
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
          style={{ height, visibility: height ? "visible" : "hidden" }}
        />
      )}
      {!height && (
        <div className={styles.fallback}>
          <h2>Preview your {market.base} covered call</h2>
          {request > 0 && (
            <p role="status">
              {timedOut ? "The simulator hasn’t loaded." : "Loading the simulator…"}
              {timedOut && (
                <button type="button" className="button button--secondary margin-left--sm"
                  onClick={() => { setTimedOut(false); setRequest(Date.now()); }}>
                  Retry simulator
                </button>
              )}
            </p>
          )}
          <p>Enter an amount and adjust the range to compare the estimated in-range APR with the locked sell price.</p>
          {home ? (
            <Link to={explorePath(market.id)}>Explore Covered calls</Link>
          ) : (
            <a href={origin + market.href} referrerPolicy="no-referrer">Check current terms in app ↗</a>
          )}
        </div>
      )}
    </section>
  );
}

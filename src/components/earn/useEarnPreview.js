import React, { useCallback, useEffect, useRef, useState } from "react";
import assets from "../../data/earn-assets.json";
import caps from "../../data/earn-cap-order.json";
import { Simulator } from "./Simulator";

export const directory = [...assets].sort((a, b) =>
  (a.featuredRank ?? Infinity) - (b.featuredRank ?? Infinity) ||
  (caps.usd[b.slug] ?? 0) - (caps.usd[a.slug] ?? 0) ||
  a.slug.localeCompare(b.slug, "en")
);
export const featured = directory.filter((asset) => asset.featuredRank);
export const primary = (asset) => asset.markets.find((item) => item.id === asset.defaultMarket);
const savedKey = "panoptic.earn.selection";

function useSelection() {
  const [market, setMarket] = useState(() => primary(featured[0]));
  useEffect(() => {
    try {
      const saved = localStorage.getItem(savedKey);
      const match = directory.flatMap((item) => item.markets).find((item) => item.id === saved);
      if (match) setMarket(match);
    } catch {
      // Private browsing can disable local storage.
    }
  }, []);
  return market;
}

export function useEarnPreview() {
  const market = useSelection();
  const row = useRef(null);
  const [visible, setVisible] = useState(false);
  const [now, setNow] = useState(0);
  const [batch, setBatch] = useState([]);
  const [quotes, setQuotes] = useState({});
  const refreshAt = useRef(0);
  useEffect(() => {
    let intersects = false;
    function update() {
      setVisible(intersects && !document.hidden);
    }
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      update();
    }, { rootMargin: "160px" });
    observer.observe(row.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  useEffect(() => {
    if (!visible) {
      setBatch([]);
      refreshAt.current = 0;
      return;
    }
    function tick() {
      const time = Date.now();
      setNow(time);
      if (time < refreshAt.current) return;
      refreshAt.current = time + 60000;
      setBatch(featured.map((item) => item.defaultMarket));
    }
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [visible]);
  const summaryId = batch[0];
  useEffect(() => {
    if (!summaryId) return;
    const timer = setTimeout(() => setBatch((ids) => ids.slice(1)), 12000);
    return () => clearTimeout(timer);
  }, [summaryId]);
  const onSummary = useCallback((data) => {
    if (!featured.some((asset) => asset.defaultMarket === data.id)) return;
    if (!Number.isFinite(data.observed) || typeof data.price !== "string") return;
    setQuotes((last) => ({ ...last, [data.id]: data }));
    if (data.apr && data.apr !== "—" && data.iv && data.fees) {
      setBatch((ids) => ids[0] === data.id ? ids.slice(1) : ids);
    }
  }, []);
  const preview = <Simulator key={market.id} market={market} summaryId={summaryId} onSummary={onSummary} />;
  return { row, quotes, now, preview };
}

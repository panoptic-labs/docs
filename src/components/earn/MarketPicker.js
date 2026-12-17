import React, { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { AssetIcon, Pair } from "./Icons";
import styles from "./picker.module.css";

function Picker({ name, value, items, render, onChoose }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const matches = items.filter((item) => item.search.toLowerCase().includes(query.trim().toLowerCase()));

  function navigate(event) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const buttons = [...event.currentTarget.querySelectorAll("button")];
    if (!buttons.length) return;
    event.preventDefault();
    const index = buttons.indexOf(event.target);
    const next = event.key === "ArrowDown" ? index + 1 : index <= 0 ? buttons.length - 1 : index - 1;
    buttons[next % buttons.length].focus();
  }

  if (items.length === 1) return <div className={styles.single}>{render(value)}</div>;
  return (
    <Popover.Root open={open} onOpenChange={(visible) => { setOpen(visible); setQuery(""); }}>
      <Popover.Trigger className={styles.trigger} aria-label={name + ": " + value.title}>
        {render(value)}
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16">
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className={styles.menu} aria-label={"Choose " + name.toLowerCase()}
          align="start" sideOffset={8} collisionPadding={12} onKeyDown={navigate}>
          {name === "Asset" && (
            <input type="search" aria-label="Search assets" placeholder="Search assets or tickers"
              value={query} onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && matches.length && !event.nativeEvent.isComposing) {
                  setOpen(false);
                  onChoose(matches[0].item);
                }
              }} />
          )}
          <div className={styles.list}>
            {matches.map((option) => (
              <button key={option.id} type="button" aria-pressed={option.id === value.id}
                onClick={() => { setOpen(false); onChoose(option.item); }}>
                {render(option, true)}
                {option.id === value.id && <span aria-hidden="true">✓</span>}
              </button>
            ))}
            {!matches.length && <p role="status">No matching assets</p>}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export default function MarketPicker({ assets, asset, market, onAsset, onMarket }) {
  const choices = assets.map((item) => ({
    item, id: item.slug, title: item.slug.toUpperCase(),
    search: [item.slug, item.name, ...item.aliases].join(" "),
  }));
  const markets = asset.markets.map((item) => ({
    item, id: item.id, title: item.base + "/" + item.quote + " on " + item.network, search: "",
  }));
  return (
    <div className={styles.row}>
      <Picker name="Asset" items={choices} value={choices.find((option) => option.item === asset)}
        onChoose={onAsset} render={({ item, title }, expanded) => {
          const pair = item.markets.find((option) => option.id === item.defaultMarket);
          return <>
            <AssetIcon key={pair.base} market={pair} />
            <strong>{title}</strong>
            {expanded && <span className={styles.detail}>{item.name === title ? pair.network : item.name}</span>}
          </>;
        }} />
      <Picker name="Market" items={markets} value={markets.find((option) => option.item === market)}
        onChoose={onMarket} render={({ item }) => <>
          <Pair market={item} />
          <span className={styles.market}>
            <strong>{item.base}/{item.quote}</strong>
            <span className={styles.detail}>{item.network}</span>
          </span>
        </>} />
    </div>
  );
}

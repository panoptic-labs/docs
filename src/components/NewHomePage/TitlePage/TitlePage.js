import "./TitlePage.css"
import "@fontsource-variable/space-grotesk"
import "@fontsource/jetbrains-mono"
import React from "react";
import Link from "@docusaurus/Link";
import { useEarnPreview } from "../../earn/useEarnPreview";

function YieldPreview() {
  const { row, preview } = useEarnPreview();
  return (
    <div className="hero-preview" ref={row}>
      {preview}
      <p>
        Yield varies. You give up gains above your range and remain exposed to losses below it.{" "}
        <Link to="/earn/methodology">How estimates work →</Link>
      </p>
    </div>
  );
}

export default function TitlePage() {
  return (
    <div className="title-page">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-copy">
          <h1 className="hero-title">
            Earn yield on <span>your tokens.</span>
          </h1>
          <p className="hero-subtitle">
            Choose the prices you’d sell at. With a perpetual covered call,
            you can earn premium while your token trades in that range.
          </p>
          <div className="hero-cta">
            <Link to="/earn" className="btn-launch">Explore assets →</Link>
            <Link to="/docs/intro" className="btn-outline">Read the docs</Link>
          </div>
        </div>
        <YieldPreview />
      </div>

      <a href="#mechanism" className="hero-scroll-hint">
        Scroll to explore
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </div>
  );
}

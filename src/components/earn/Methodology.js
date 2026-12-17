import React from "react";
import Link from "@docusaurus/Link";
import EarnLayout from "./EarnLayout";
import styles from "./discovery.module.css";

export default function Methodology() {
  return (
    <EarnLayout className={styles.page} label="Methodology"
      title="How Panoptic estimates covered call earnings"
      description="Read the inputs behind Panoptic Earn, from volatility and tick rounding to in-range APR, forecast odds and historical pool fees."
      updated="2026-12-15">
      <article className={styles.method}>
        <h1>How Panoptic estimates covered call earnings</h1>
        <p>Start with the price you’d accept for your tokens. Then compare the premium rate while the price is in your range with how long it might stay there. Both estimates can change before you open a position.</p>
        <section>
          <h2>What does the range mean?</h2>
          <p>Prices are in quote tokens per unit of the asset you sell. For <Link to="/earn/hype">HYPE/USDC</Link>, a price of 60 means 60 USDC per HYPE. The pool represents prices as discrete steps called ticks. The app accounts for token order and decimals when it converts between ticks and prices.</p>
          <p>Medium uses the pool’s weekly width, rounded up to a whole number of tick intervals. The app selects the available call closest to 30 delta, a measure of price sensitivity. Narrow and Wide use one-day and 30-day settings. The app rounds custom bounds outward to the pool’s tick grid. Exact bounds must already form a valid tick interval. Check the aligned prices before review.</p>
          <p>The locked sell price is the price at the strike tick, near the geometric mean of the bounds. It represents the effective price for full conversion before premium and costs. Above the range you give up further gains. If the price reverses through the range while the call stays open, your position can shift back into the original asset.</p>
        </section>
        <section>
          <h2>Where does In-range APR come from?</h2>
          <p>The app estimates a full day of premium at the in-range rate using recent pool trading activity, available liquidity, the fee tier and applicable protocol fee deductions. When candle data cannot support the estimate, it can use on-chain fee growth. The current seller multiplier adjusts the base estimate for the position.</p>
          <p>Divide the adjusted daily premium by the current spot value of the same quantity of the underlying. Multiply by 365 and express the result as a percentage. This simple annualization assumes no compounding. The rate excludes changes in the value of your tokens and does not represent your return after commissions, borrowing costs or gas.</p>
          <aside className={styles.example}>
            <h3>Worked example · <time dateTime="2026-12-15">December 15, 2026</time></h3>
            <p>Use the app’s calculation test inputs for a hypothetical position worth 365 USDC. A daily base premium of 0.811 USDC and a multiplier of 1.25 give 1.01375 USDC for a full day in range.</p>
            <p>1.01375 ÷ 365 × 365 × 100 = 101.375%. The preview rounds this to <strong>101.4% In-range APR</strong>. The example uses fixed inputs independent of live market rates.</p>
          </aside>
          <p><Link to="/docs/product/streamia">How premium accrues on Panoptic →</Link></p>
        </section>
        <section>
          <h2>How does volatility affect the forecast?</h2>
          <p>Implied volatility (IV) estimates annualized price variability from the pool’s fee rate, hourly volume and liquidity near the current tick. Exponential weighting with a seven-day span gives recent hours more influence. Dynamic fees or missing inputs can leave IV unavailable. The app can use realized volatility from price history or a model assumption for forecasts. Those substitutes do not count as observed IV.</p>
          <p>The model treats changes in log price as normally distributed with zero drift and constant volatility. The weekly outlook covers seven days. The covered call has no scheduled expiry. Sudden jumps and changing liquidity can make the estimates unreliable.</p>
          <p><strong>Endpoint odds</strong> describe where the price could finish. <strong>Expected time in range</strong> averages the chance of being inside the range across the horizon. A price can spend six days in range and finish above it. The forecast weights the in-range rate by expected time in range. Multiplying by the odds of finishing inside would answer a different question.</p>
        </section>
        <section>
          <h2>What does the history chart show?</h2>
          <p>The price chart starts at seven days unless you have a saved preference. The fee chart follows the visible price window. It estimates the base liquidity fees your selected range could have earned over complete historical candles. Fees pause outside the range. Token amounts cover the displayed period. Historical APR uses starting liquidity value and annualizes over that window.</p>
          <p>The simulation excludes price impact, compounding, Panoptic’s premium spread, protocol deductions and transaction costs. Short windows and gaps can distort the result. Actual earnings depend on future activity, your position and time in range. Premium may not cover losses if your asset falls.</p>
          <Link to="/earn">Return to Earn and compare ranges →</Link>
        </section>
      </article>
    </EarnLayout>
  );
}

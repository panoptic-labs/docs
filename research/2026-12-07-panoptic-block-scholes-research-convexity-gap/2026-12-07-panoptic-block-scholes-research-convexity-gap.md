---
slug: panoptic-block-scholes-research-convexity-gap
title: "Onchain Convexity Gap — Block Scholes Part III"
tags: [Gamma, AMM, LP, RV, IV, Volatility Premium]
image: /img/research/panoptic-block-scholes-convexity-gap.png
description: "Panoptic-native traders are supplied with the analytical tools for configuring whether to go long or short on perpetual options convexity."
---

![](./00.png)
_**Panoptic is debuting its platform-native "breakeven spread multiplier surface" to equip users in pinpointing the cheapness or richness of perpetual options.**_

---

## Summary

-   Uniswap pays liquidity providers (LPs) one flat fee rate, but the gamma risk they sell is not flat. Panoptic's multiplier is the correction, and it has to exist whenever the two respond differently to volatility.
    
-   Over two years of ETH-USDC 5bps pool data, daily fees grew with realized volatility as $σ^{1.66}$, while gamma scalping P&L grew with $σ^2$. The fair multiplier therefore rises with volatility: for a weekly at-the-money position it is 0.74 at 25% realized volatility, 0.97 at 55% and 1.19 at 100%.
    
-   Realized volatility and range width set the fair multiplier, from 0.51 for yearly ranges in calm markets to 1.40 for daily ranges in volatile ones. Read the other way, a traded multiplier implies the volatility at which a position breaks even.
    

## S1 An LP position is a short perpetual option with two volatility-driven cash flows

  

In the [first report](/research/panoptic-block-scholes-research-perpetual-options) of this series we showed that a Uniswap v3 liquidity provider (LP) position behaves like a short perpetual option. A constant function AMM LP position (such as those on Uniswap) is short convexity, losing out when the price moves sharply. That short convexity is compensated for by the collection of trading fees. Panoptic, which facilitates trading such LP positions long and short, that income is paid as "streamia”: the continuous premium a long option holder pays to borrow the LP's liquidity.

  

The [second report](/research/panoptic-block-scholes-research-gamma-scalping) showed that dynamically delta-hedging an LP position produces two off-setting cash flows that both depend on the volatility delivered by the underlying asset while holding the position:

  

-   The LP fee. AMMs pay the LP a fixed-rate fee on all volume that trades through the position's price range. On Panoptic, the long option holder pays this fee, scaled by a [multiplier](/research/liquidity-spread), as streamia: the rent for holding the position.
    
-   The gamma scalping P&L. Delta-hedging a short-gamma LP position requires the holder to buy when the underlying price rises and sell when it falls, incurring a cost to the LP. The holder of the long option on Panoptic is on the other side, buying low and selling high, and earns that gamma scalping profit-and-loss (P&L) when delta-hedging the long convexity position.
    

  

However, nothing in an AMM’s fee design explicitly ties the first cash flow to the second. Our previous report found that in the ETH-USDC 30bps pool, fees paid to LPs ran up to 18% below the cost of gamma scalping their delta exposure between January 2024 and December 2025.

  

In this report, we map the ratio between the two cash flows and define the multiplier at which they break even. We map it against realized volatility, range width (Panoptic standardizes LP position widths as daily, weekly, monthly and yearly by matching the gamma of the position to that of a vanilla option of a given tenor) and against the center of the range (the analogue of its strike).

## S2 What the multiplier is, and why it must exist

Panoptic lets a trader take either a long or short view on an LP position: hold the convexity and pay streamia, or sell it and receive streamia. If convexity is fairly priced, the price paid to hold it should be (on average) equal what holding it earns. The ratio between the expectation of the cost of short convexity and its compensation in accumulated trading fees defines a fair, or breakeven, multiplier:

  

$$
\text{Breakeven Multiplier} = \text{Gamma Scalping P\&L} \div \text{Fees}
$$

  

Above 1, the long option holder's hedging earns more than the fees it pays; below 1, the fees win.

  

Even in expectation, there is no reason for the ratio to be 1. AMMs do not set their fee from the value of convexity, and the two cash flows respond to volatility in different ways. Fees accrue on every trade that crosses the range, so a price that moves back and forth within a block pays fees without producing any hedging gain. Hedging P&L crystallizes only on net price moves. On a pool with a wide fee tier, a long, quiet stretch earns little fee until the price has moved further than the fee itself.

  

To value the hedging side, we work in the idealized world that Black-Scholes assumes, where the fair price of an option is the frictionless cost (i.e. no trading fees or slippage) of hedging it. The long option holder rebalances the delta hedge every block (every 12 seconds on Ethereum mainnet) at no cost. The expected gamma scalping P&L then accrues at the rate ½ΓS²σ², where Γ is the position's gamma, S the spot price and σ the realized volatility.

  

In our simulated backtest, hedging every block on the pool's own prices recovered 0.96–1.00 times the P&L that this formula predicts from the same 12-second price moves, with a daily correlation of 0.99–1.00. Real hedgers rebalance less often and pay to trade, so their own breakeven multiplier will differ.

  

Figure 1 tracks both cash flows for one representative position: a weekly-width range centered at 50 delta (at the money) in the ETH-USDC 5bps pool. Both climb steadily, and the gamma scalping P&L pulls ahead in bursts during volatile spells. The ratio of the two slopes is the multiplier that would have made the trade fair. Over the two years, gamma scalping P&L of 1.84 against fees of 1.70 (in backtest units) gives a breakeven multiplier of 1.08. A long option holder paying streamia at more than 1.08 times the Uniswap fee would have lost money; one paying less would have profited.

![](./01.png)
>_Figure 1. Cumulative fees and cumulative gamma scalping P&L (½ΓS²σ², hedged every block) for a weekly-width, 50Δ-centered position in the ETH-USDC 5bps pool, 1 Oct 2024 – 30 Sep 2026. Lower panel: their ratio, the cumulative breakeven multiplier. Source: Panoptic, Block Scholes._

However, indexing by time obscures the true relationship: both cash flows are driven by volatility. Figure 2 plots each day's fees against that day's realized volatility for all 12 positions we tested: four widths by three centers (25, 50 and 75 delta). Every panel shows the same pattern – fees rise with realized volatility with a correlation of 0.85–0.90, and higher periods of realized volatility lead to a super-linear increase in trading fees accumulated by an LP position.

![](./02.png)
>_Figure 2. Fees collected per UTC day against that day's realized volatility, by position: rows are range widths, columns are range centers. ETH-USDC 5bps, 1 Oct 2024 – 30 Sep 2026. Source: Panoptic, Block Scholes._

The shape is a [power law](/research/uniswap-violates-geometric-brownian-motion). Fitted in logs, the weekly 50Δ position's fees scale with $σ^{1.66}$ (95% confidence interval 1.59–1.72), and the exponent is between 1.64 and 1.66 across all 12 positions tested. Gamma scalping P&L scales as $σ^2$ as given by Black-Scholes theory.
  

Figure 3 plots the resulting fitted curve of fees accrued as a function of realized volatility level alongside the expected gamma scalping P&L, both for the representative weekly 50Δ position. The two curves intersect at 60% RV. Below that level, fees accrued exceed the gamma scalping P&L and a multiplier of 1 overcharges the long option holder. Above that level of realized volatility, fees accrued by the LP position fall short of the cost to delta hedge the position. Because fees grow as $σ^{1.66}$ and hedging P&L as $σ^2$, their ratio, the breakeven multiplier, grows as $σ^{0.34}$. It is 0.74 at 25% RV, 0.97 at the two-year median of 55% and 1.19 at 100%.


![](./03.png)
>_Figure 3. Daily fees, the fitted expected-fee curve and the expected gamma scalping P&L against realized volatility, weekly-width 50Δ position, ETH-USDC 5bps, 1 Oct 2024 – 30 Sep 2026. Source: Panoptic, Block Scholes._


The core result is that LP accrued trading fees and the P&L from gamma scalping the short-convexity position are different functions of volatility. Therefore, no single multiplier is fair in all markets. Furthermore, the fair multiplier is an invertible function of realized volatility, meaning that a multiplier set by an informed, efficient, and liquid market can be used as an implication of the instantaneous volatility rate expected by the market.

## S3 The multiplier surface

Figure 3 shows the relationship between fees or gamma scalping P&L and realized volatility for a single representative position, with an effective strike ATM and an effective tenor of one-week. Repeating the fit at several effective tenors the breakeven multiplier as a surface over realized volatility and range width (Figure 4, for ranges centered at 50 delta).


![](./04.png)
>_Figure 4. Breakeven multiplier (½ΓS²σ² ÷ fitted fees) over realized volatility and range width, 50Δ center, fitted at the four widths and interpolated in log width between them. ETH-USDC 5bps, 1 Oct 2024 – 30 Sep 2026. Source: Panoptic, Block Scholes._


1.  Vanilla implied volatility surfaces represent implied volatility as a function of strike (or moneyness) and tenor. Here, we instead plot realized volatility and width instead, for two reasons. The multiplier is a function of volatility itself, so volatility belongs on an axis.
    
2.  Second, the center of a range matters much less than its width.
    

  

At the median RV, the fitted fee per day of a daily, weekly or monthly range changes by a factor of at most 1.07 across the three centers, against a factor of 15 between daily and yearly widths. The breakeven multiplier at 55% RV spans 0.98–1.01 across centers for daily ranges and 0.94–1.00 for weekly ones. Yearly ranges spread more widely across centers, 0.59–0.94.

  

The surface runs from 0.51 for yearly ranges at 20% RV to 1.40 for daily ranges at 150% RV. Both corners follow the same logic, as both axes measure how much gamma is realized. A narrow range concentrates gamma around spot and high volatility realizes it, producing hedging P&L with which a flat fee cannot keep pace. A wide range in a quiet market is the opposite: little gamma, little of it realized, and fees that more than cover it.

  

For a trader, the surface answers a practical question: what multiplier is fair for this position, given a view on realized volatility? A traded multiplier below the surface at the trader's forecast makes convexity cheap to hold, while one above it makes convexity expensive.

  

The mapping also runs the other way. Because the breakeven multiplier rises steadily with RV, a traded multiplier implies the realized volatility at which a position breaks even. That is an implied-volatility-like number, but not an implied volatility in the vanilla sense. The multiplier prices volatility as it is realized and paid for, not through an upfront premium on future volatility

  

Panoptic's current convention converts a multiplier into a volatility as IV = RV·√multiplier, which treats streamia as linear in variance: a multiplier of 1 is then fair at any volatility. Our fits show fees growing more slowly than variance, so a multiplier of 1 is fair only near 60% RV for the weekly 50Δ position, and the fair multiplier is higher in more volatile markets.

## S4 Conclusion and caveats

The multiplier exists because an AMMs fee structure and an LP's gamma scalping P&L are both functions of (but respond differently to) volatility. Over two years of ETH-USDC 5bps data, fees grew as $σ^{1.66}$ against $σ^2$ for gamma scalping P&L, so the fair multiplier rises with realized volatility and is highest for narrow ranges. Across the widths Panoptic lists and realized volatility of 20% to 150%, it runs from 0.51 to 1.40, and it can be read in either direction: as the fair multiplier for a view on volatility, or as the volatility a traded multiplier implies.

  

The results come with caveats:

  

-   Idealized hedging. The gamma side assumes delta is rehedged every block at no cost. A hedger who rebalances less often or pays to trade earns a different P&L, resulting in a lower multiplier after trading costs and slippage are taken into account,
    
-   Pool versus index volatility. We measure RV on Block Scholes’ ETH index. The pool's own 12-second price moves are smaller than the index's, so hedging every block on pool prices earns 0.85–0.88 times the expected value that the ½ΓS²σ² theory implies. On that basis the weekly 50Δ position breaks even at 0.95 rather than 1.08.
    
-   Thin data at high volatility. Only 49 of the 718 days had RV above 100%, and only 7 above 150%.
    
-   Fee spikes and dead positions. Several trades within one block can pay fees with no matching hedge gain, as in the intra-block flash crash in [Report 2](/research/panoptic-block-scholes-research-gamma-scalping).
    
-   Standard widths only. Panoptic standardizes ranges as daily, weekly, monthly and yearly, and the surface is fitted at those four widths.
    
-   One pool. All results are for ETH-USDC 5bps; other fee tiers and pairs are a natural extension.

![](./05.png)

*Join the growing community of Panoptimists and be the first to hear our latest updates by following us on our [social media platforms](https://links.panoptic.xyz/all). To learn more about Panoptic and all things DeFi options, check out our [docs](/docs/intro) and head to our [website](https://panoptic.xyz/).*

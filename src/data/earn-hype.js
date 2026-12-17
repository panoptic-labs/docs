export const hype = {
  slug: "hype",
  market: "hype-unichain",
  status: "draft",
  title: "Earn on HYPE with perpetual covered calls",
  description:
    "Preview HYPE covered calls on Unichain. Choose a HYPE/USDC selling range, check the estimated in-range APR and see what happens if HYPE rallies.",
  heading: "Earn premium on HYPE",
  intro:
    "Already hold HYPE? Choose the prices at which you’d be comfortable selling it for USDC. With Panoptic’s perpetual covered calls on Unichain, you can earn premium while HYPE trades in that range.",
  example:
    "Suppose you select a $60 to $65 range for 100 HYPE. At $63, your position holds a mix of HYPE and USDC. Above $65, it holds USDC. You’ve sold progressively through the range, so your effective sale price is below $65. If the price falls back through the range while the position is open, the mix shifts back toward HYPE.",
  methodology:
    "In-range APR estimates the annualized premium rate while HYPE trades inside your range. It varies with trading activity and market conditions. Your return also depends on time in range, price changes and costs. The locked sell price shows the effective price if your position converts fully to USDC.",
  questions: [
    [
      "Can I earn on HYPE without staking it?",
      "Yes. You can earn options premium by committing HYPE to a selling range. You’ll need the supported HYPE token on Unichain for this market. Check your network and token address before moving funds.",
    ],
    [
      "Why does my estimated APR change when I narrow the range?",
      "A narrower range concentrates your position over a smaller price interval. That can increase the estimated in-range APR, but a smaller price move can also take you out of range.",
    ],
    [
      "Do I have to sell my HYPE after seven days?",
      "No. Seven days is the weekly preview’s outlook. A perpetual covered call has no scheduled expiry. Conversion depends on where HYPE trades relative to your range.",
    ],
  ],
  risks:
    "If HYPE falls below $60 in this example, you hold HYPE and remain exposed to further declines. If it rallies above $65, you miss the additional upside. Premium may not cover losses. Consider smart contract risk, the risks of holding bridged HYPE and your exposure to USDC. Trading eligibility is checked in the app.",
  updated: "2026-12-15",
};

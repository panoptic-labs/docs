import { hype } from "./earn-hype";

// Examples use the default market and never supply simulator inputs.
const drafts = {
  btc: [
    "Keep track of your wrapper when setting a Bitcoin selling range. WBTC and cbBTC give you different choices of network and proceeds.",
    "Can I receive ether instead of USDC for my Bitcoin?",
    "Choose WBTC/WETH on Ethereum or cbBTC/WETH on Base. The range then measures wrapped ether per wrapped bitcoin. A rise in the dollar price of Bitcoin alone won’t tell you whether the position converted.",
    "0.1", "80,000", "90,000", "85,000",
  ],
  eth: [
    "If you already plan to trim an ether position on a rally, compare selling ranges on the network where you hold WETH.",
    "Can I combine WETH from Base and Arbitrum?",
    "Each position belongs to one pool on one chain. Select the network that holds your WETH. Check the available balance there separately from any native ETH you keep for network fees.",
    "2", "3,000", "3,300", "3,150",
  ],
  zec: [
    "A Zcash holder who already has cbZEC on Base can preview a gradual sale for USDC while keeping exposure below the chosen range.",
    "Can I send ZEC from a shielded wallet to this position?",
    "This pool takes Coinbase Wrapped ZEC on Base. A native Zcash balance cannot fund the covered call directly. Check the token contract on Base before considering a transfer.",
    "5", "300", "340", "320",
  ],
  sol: [
    "Think in ether per SOL. This market lets you choose a rate at which you would exchange wrapped SOL for wrapped ether.",
    "Why can SOL rise in dollars without entering my range?",
    "Ether can rise at the same time. The pool measures SOL against WETH, so equal percentage moves leave that ratio unchanged. Your position uses the Ethereum token, separate from native SOL on Solana.",
    "10", "0.04", "0.05", "0.045",
  ],
  bnb: [
    "Choose what you want to hold after selling wrapped BNB. A USDT range expresses a different target from a range quoted in ETH.",
    "Which ETH would I receive from the WBNB/ETH pool?",
    "That pool quotes WBNB in the ETH token on BNB Chain. Conversion leaves the proceeds on that chain. Check the exact token before planning to use them elsewhere.",
    "3", "600", "660", "630",
  ],
  near: [
    "Set aside the portion of your Ethereum NEAR balance you would exchange for USDC. A selling range can spread that conversion over several prices.",
    "Does the preview use NEAR in my NEAR account?",
    "The Ethereum market reads an ERC-20 NEAR token. A balance on the NEAR network stays separate. Check the chain and token address before using a wallet balance to size your example.",
    "500", "2", "2.40", "2.20",
  ],
  lit: [
    "If you hold Lighter tokens, start with a USDC target for a partial sale. Preview just the LIT you are comfortable converting.",
    "How can I tell which LIT the pool uses?",
    "The Ethereum pool identifies its base token as Lighter. Compare the contract address with your wallet’s token details. A ticker match alone cannot establish that another asset is compatible.",
    "250", "1.20", "1.60", "1.40",
  ],
  vvv: [
    "Decide how much of your Venice Token balance on Base you could give up during a rally before choosing a USDC range.",
    "Can I keep some VVV available outside the covered call?",
    "Yes. Enter only the VVV you would put into this position. For example, committing 50 of 150 available tokens leaves 100 outside its conversion range, assuming no other transfers.",
    "50", "6", "8", "7",
  ],
  wprl: [
    "Price Wrapped Pearl in USDT and explore a sale across a band instead of depending on a single target price.",
    "Can I set a USDC target for WPRL?",
    "The listed Ethereum pool uses USDT. A number entered in the range means USDT per WPRL. If your eventual spending target is in USDC, allow for a separate exchange and its costs.",
    "1,000", "0.08", "0.10", "0.09",
  ],
  arb: [
    "An ARB holder looking to build a WETH balance can choose how much ether each ARB should fetch as the price moves higher.",
    "Is the target measured in ARB per ETH?",
    "Read it the other way around. Each bound is WETH per ARB. The preview may abbreviate WETH as ETH, but the quote token in the Arbitrum pool is wrapped ether.",
    "2,000", "0.00010", "0.00014", "0.00012",
  ],
  link: [
    "Pick a destination for your Chainlink tokens before comparing rates. You can set a dollar-denominated target in USDC or a relative target in WETH.",
    "What if LINK outperforms ETH during a broad selloff?",
    "LINK can enter a WETH selling range even while both tokens fall in dollars. If you want USDC proceeds, choose that market and set the bounds in USDC per LINK.",
    "100", "15", "19", "17",
  ],
  uni: [
    "Choose the UNI you would sell on a rally. Compare the proceeds from a USDC range with a separate range priced in wrapped ether.",
    "Is this the same as depositing a Uniswap liquidity position?",
    "The covered call starts with a UNI token amount. A position representing liquidity in another Uniswap pool cannot substitute for that balance. Check the selected quote before setting your target.",
    "200", "7", "9", "8",
  ],
  aave: [
    "Use a portion of your AAVE balance to explore selling into USDC. Switch to WETH if you would prefer to hold ether after conversion.",
    "Can I use an interest-bearing receipt from Aave?",
    "The supported base asset is the AAVE token itself. A receipt for lending another asset through Aave represents a different balance. Confirm the asset symbol and contract in your wallet.",
    "8", "150", "180", "165",
  ],
  ena: [
    "Think about the ENA price relative to ether before committing tokens. The proceeds of this covered call are denominated in WETH.",
    "Will my ENA convert into USDe?",
    "The Ethena token in this market trades against wrapped ether on Ethereum. If the price stays above your upper bound, your converted position holds WETH. USDe is not part of this pair.",
    "4,000", "0.00008", "0.00012", "0.00010",
  ],
  pendle: [
    "Compare a PENDLE selling range on Ethereum and Arbitrum. Both markets quote in wrapped ether, but trading activity can differ.",
    "Do I need to choose a Pendle maturity?",
    "This position uses PENDLE tokens directly. Principal tokens and yield tokens with maturity dates are separate instruments. The weekly outlook helps you explore price outcomes without choosing an expiry.",
    "300", "0.0010", "0.0014", "0.0012",
  ],
  morpho: [
    "If you would accept wrapped ether for some MORPHO, set a range in WETH and inspect how quickly the position could convert on Base.",
    "Can I use shares in a Morpho vault?",
    "The pool requires the MORPHO token on Base. A vault share represents a different asset, even when it appears beside MORPHO in your wallet. Check the token address and available amount.",
    "800", "0.0004", "0.0006", "0.0005",
  ],
  eigen: [
    "For EIGEN already available in your wallet, explore how much upside you would exchange for the opportunity to collect premium in a USDC range.",
    "Can I include EIGEN that I’ve committed elsewhere?",
    "Size the example using EIGEN you can actually provide on Ethereum. A locked balance or a receipt token from another protocol cannot stand in for transferable EIGEN in this pool.",
    "600", "1", "1.40", "1.20",
  ],
  drv: [
    "Compare the same DRV selling target on Ethereum and Base. Start with the network where your Derive tokens are available.",
    "Why might the DRV estimates differ between networks?",
    "The two DRV/USDC pools have separate trading activity and liquidity. A matching target does not guarantee the same premium estimate. Changing networks also changes which wallet balance you can use.",
    "5,000", "0.268", "0.417", "0.314",
  ],
  xaut: [
    "Choose how much Tether Gold you would exchange for USDT. Set your targets in USDT per XAUt token and review the sale price.",
    "Can I substitute PAXG for XAUt?",
    "Each token has its own contract and market. The Tether Gold pool pairs XAUt with USDT, while the Pax Gold example uses USDC. Choose the instrument you already hold before comparing estimates.",
    "0.5", "3,000", "3,200", "3,100",
  ],
  paxg: [
    "Consider a fractional sale of Pax Gold. The range lets you specify how much USDC you would accept per PAXG without committing your entire balance.",
    "Does entering half a PAXG halve my price bounds?",
    "No. Bounds always describe USDC for one whole PAXG. Entering 0.5 changes how many tokens participate. Review the amount and the unit price separately when estimating the proceeds.",
    "0.5", "3,100", "3,500", "3,300",
  ],
  gld: [
    "If you hold the Robinhood token for SPDR Gold Trust, choose the USDG prices where you would reduce that exposure.",
    "Is GLD interchangeable with a gold token on Ethereum?",
    "GLD here refers to the Robinhood token for SPDR Gold Trust. PAXG and XAUt are separate contracts with different quote assets. A GLD share held in a brokerage account cannot fund this position.",
    "4", "250", "270", "260",
  ],
  ant: [
    "Choose a USDG range for your tokenized Anthropic position. The price that matters for conversion is the ANT token price in the selected pool.",
    "Can I use another token with the ANT ticker?",
    "Check that the wallet lists the Robinhood token for Anthropic on Robinhood Chain. An unrelated ANT contract or a holding of company shares does not supply the required tokens.",
    "2", "100", "120", "110",
  ],
  spcx: [
    "For tokenized SpaceX exposure, check the wrapper first. SPCX on Robinhood Chain and wSPCXx on Ink offer separate paths into USDG.",
    "Does one SpaceX range cover both of my token balances?",
    "A position applies to one contract and one pool. If you hold both wrappers, compare each preview independently. The price of one token cannot trigger conversion of the other position.",
    "6", "70", "90", "80",
  ],
  nvda: [
    "Plan a partial sale of tokenized NVIDIA by comparing the USDG range you would accept with the upside you want to keep.",
    "Does the NVIDIA share price determine when my range fills?",
    "The selected token pool determines conversion. NVDA on Robinhood Chain and wNVDAx on Ink can trade at different prices. Use the quote for your wrapper even if you also track NVIDIA shares.",
    "12", "150", "170", "160",
  ],
  tsla: [
    "Explore converting some tokenized Tesla into USDG while keeping a separate balance outside the range for a larger rally.",
    "What if my Tesla token rallies and then reverses?",
    "While the position stays open, a retreat through the range shifts its holdings back toward the selected Tesla token. Seeing USDG at the peak does not make those proceeds permanent.",
    "3", "300", "360", "330",
  ],
  aapl: [
    "Budget a sale of tokenized Apple in USDG. Check whether your wallet holds the Robinhood token or the wrapped xStock before choosing prices.",
    "Can I use the same Apple amount after switching networks?",
    "The two pools draw from different balances. Enter the number of AAPL tokens available on Robinhood Chain or wAAPLx tokens available on Ink. Recheck your bounds against that pool’s spot price.",
    "5", "200", "220", "210",
  ],
  googl: [
    "For tokenized Alphabet Class A, choose a USDG target and compare the top of your range with the effective sale price for full conversion.",
    "Can I enter GOOG instead of GOOGL?",
    "The Robinhood Chain market identifies the token as GOOGL, referencing Alphabet Class A. Check the final letter and the contract. A different Alphabet instrument is outside this market.",
    "8", "160", "200", "180",
  ],
  amzn: [
    "Set a USDG selling range for the Amazon tokens you would part with. Keep the rest separate if you want exposure above your upper bound.",
    "Can I set a target for all my Amazon proceeds?",
    "The bounds specify USDG per AMZN token. A target for a whole holding is a different number. Check the locked sell price and the number of tokens you entered before reviewing.",
    "10", "180", "210", "195",
  ],
  ttwo: [
    "Use a hypothetical price jump to test a sale of tokenized Take-Two. Consider which rally you would be comfortable missing beyond the upper bound.",
    "Does a move past my range sell all TTWO at the high price?",
    "Conversion happens across the interval. The high bound marks where the mix finishes shifting to USDG. Even a sharp move can leave the effective sale price below that bound.",
    "4", "210", "250", "230",
  ],
  pltr: [
    "Start with the wrapped Palantir xStock in your Ink wallet. A range lets you choose where to exchange that token for USDG.",
    "Why does the Palantir market show wPLTRx?",
    "The leading w identifies the wrapped token used by the Ink pool. Check that exact contract in your wallet. Unwrapped PLTRx and ordinary PLTR shares cannot substitute for wPLTRx here.",
    "15", "80", "100", "90",
  ],
  nflx: [
    "Consider a gradual sale of wrapped Netflix xStock for USDG. Compare a narrow interval near your target with a wider one that starts converting earlier.",
    "Can I base the NFLX range on a brokerage quote?",
    "Check the wNFLXx price on Ink before choosing a range. The contract quantity and the pool quote are the inputs to the preview. A displayed share price elsewhere may differ.",
    "7", "90", "110", "100",
  ],
  spy: [
    "Choose a selling range for your tokenized S&P 500 exposure. Start with the wrapper you own and decide how much you would convert into USDG.",
    "Should I enter the S&P 500 index level?",
    "Enter the price of one SPY token on Robinhood Chain or one wSPYx token on Ink in USDG. Index points measure something different and would give you an unintended selling range.",
    "3", "550", "610", "580",
  ],
  qqq: [
    "Explore taking some tokenized Nasdaq exposure off the table. Set the USDG levels where you would exchange the selected QQQ wrapper.",
    "Can I use a basket of technology stocks for this call?",
    "The market takes one of two specific tokens, QQQ on Robinhood Chain or wQQQx on Ink. Holdings of individual companies in the index cannot be combined to fund this position.",
    "5", "450", "510", "480",
  ],
};

export function earnCopy(asset, selectedMarket) {
  if (asset.slug === "hype") {
    return { ...hype, scenario: "What happens if HYPE trades between $60 and $65?" };
  }
  const [lead, question, answer, amount, low, high, middle] = drafts[asset.slug];
  const defaultMarket = asset.markets.find((item) => item.id === asset.defaultMarket);
  const { base, quote, network } = defaultMarket;
  const preview = selectedMarket ?? defaultMarket;
  const tokenized = ["stocks", "etfs"].includes(asset.category) || asset.slug === "gld";
  const relative = preview.quote === "WETH";
  const showingExample = preview.id === defaultMarket.id;
  const pair = base + "/" + quote;
  const symbol = asset.slug.toUpperCase();
  const heading = "Earn premium on " + (tokenized ? asset.name : symbol);
  return {
    heading,
    title: "Earn on " + asset.name + " with perpetual covered calls",
    description: `Preview ${asset.name} covered calls with ${pair} on ${network}. Adjust your selling range, check in-range APR and see how much upside you give up.`,
    intro: `${lead} With a perpetual covered call on ${pair} on ${network}, you can earn premium while the price trades in your range.`,
    scenario: `What happens at ${middle} ${quote} per ${base}?`,
    example: `Suppose you commit ${amount} ${base} on ${network} to a range from ${low} to ${high} ${quote}. At ${middle}, you hold a mix of ${base} and ${quote}. Above ${high}, the position holds ${quote}. If the price falls back through the interval while the call stays open, the mix shifts toward ${base} again.`,
    methodology: `In-range APR estimates the annualized premium rate while ${preview.base} trades between your bounds. Time outside the range, fees and price changes affect your return. The locked sell price estimates the effective price in ${preview.quote} per ${preview.base} after full conversion.`,
    questions: [
      [question, answer],
      [`How much ${preview.base} could I end up selling?`, showingExample ? `All of the amount you commit. In this example you give up further gains on ${amount} ${base} above ${high} ${quote}. Reducing the amount leaves more of your holdings outside the call.` : `All the ${preview.base} you commit can convert to ${preview.quote} above your range. Reduce the amount to keep some holdings outside the call.`],
      relative
        ? [`Does earning premium protect me if WETH falls?`, `No. Even after full conversion, the dollar value of your WETH can fall. Check both sides of the pair when considering your overall exposure.`]
        : [`Will the call convert to ${preview.quote} after a week?`, `Seven days is the preview horizon. The call has no scheduled expiry. The price of ${preview.base} relative to your range determines the mix you hold.`],
    ],
    risks: `Below ${showingExample ? `${low} ${quote} in this example` : "your selected range"}, you remain exposed to further declines in ${preview.base}. Premium may not cover losses. Consider smart contract risk and exposure to ${preview.quote}. ${tokenized ? "This market uses tokens, not brokerage shares. The token can diverge from its reference instrument." : "Check the network and token contract before committing funds."} The app checks trading eligibility.`,
    updated: "2026-12-15",
  };
}

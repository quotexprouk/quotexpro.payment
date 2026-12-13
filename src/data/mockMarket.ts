import { AssetPair, Candle, NotificationItem, SignalItem, TournamentItem } from '../types';

export const ASSET_PAIRS: AssetPair[] = [
  {
    id: 'cad-chf',
    symbol: 'CAD/CHF (OTC)',
    shortLabel: 'CAD/CHF (...',
    category: 'Currencies',
    isOtc: true,
    payout: 92,
    basePrice: 0.61761,
    decimals: 5,
    baseCountry: 'CA',
    quoteCountry: 'CH',
    change24h: -0.38,
  },
  {
    id: 'eur-usd',
    symbol: 'EUR/USD (OTC)',
    shortLabel: 'EUR/USD (...',
    category: 'Currencies',
    isOtc: true,
    payout: 90,
    basePrice: 1.08452,
    decimals: 5,
    baseCountry: 'EU',
    quoteCountry: 'US',
    change24h: 0.24,
  },
  {
    id: 'usd-bdt',
    symbol: 'USD/BDT (OTC)',
    shortLabel: 'USD/BDT (...',
    category: 'Currencies',
    isOtc: true,
    payout: 94,
    basePrice: 119.48,
    decimals: 2,
    baseCountry: 'US',
    quoteCountry: 'BD',
    change24h: 0.15,
  },
  {
    id: 'gbp-jpy',
    symbol: 'GBP/JPY (OTC)',
    shortLabel: 'GBP/JPY (...',
    category: 'Currencies',
    isOtc: true,
    payout: 91,
    basePrice: 192.642,
    decimals: 3,
    baseCountry: 'GB',
    quoteCountry: 'JP',
    change24h: 0.61,
  },
  {
    id: 'aud-cad',
    symbol: 'AUD/CAD',
    shortLabel: 'AUD/CAD',
    category: 'Currencies',
    isOtc: false,
    payout: 88,
    basePrice: 0.90315,
    decimals: 5,
    baseCountry: 'AU',
    quoteCountry: 'CA',
    change24h: -0.14,
  },
  {
    id: 'btc-usd',
    symbol: 'Bitcoin (OTC)',
    shortLabel: 'BTC/USD (...',
    category: 'Crypto',
    isOtc: true,
    payout: 87,
    basePrice: 98420.5,
    decimals: 2,
    baseCountry: 'BTC',
    quoteCountry: 'US',
    change24h: 2.15,
  },
  {
    id: 'gold-otc',
    symbol: 'Gold (OTC)',
    shortLabel: 'XAU/USD (...',
    category: 'Commodities',
    isOtc: true,
    payout: 89,
    basePrice: 2684.4,
    decimals: 2,
    baseCountry: 'XAU',
    quoteCountry: 'US',
    change24h: 0.82,
  },
];

// Generate realistic randomized candles with mixed small, medium, and large bodies & wicks
export function generateInitialCandles(pair: AssetPair, count = 48, intervalSec = 60): Candle[] {
  const nowSec = Math.floor(Date.now() / 1000);
  const endSec = nowSec - (nowSec % intervalSec);
  const candles: Candle[] = [];

  const baseScale = pair.basePrice * 0.00135;
  // Start slightly offset randomly around basePrice so every refresh has a unique chart shape
  let price = pair.basePrice + (Math.random() - 0.5) * baseScale * 4;
  let trendBias = (Math.random() - 0.5) * 0.35;

  for (let i = 0; i < count; i++) {
    const t = endSec - (count - 1 - i) * intervalSec;

    // Occasionally shift mini-trend direction
    if (i % 6 === 0 || Math.random() < 0.18) {
      trendBias = (Math.random() - 0.5) * 0.55;
    }

    // Mix small (0.15x-0.5x), medium (0.6x-1.2x), and occasional large (1.4x-2.4x) candles
    const roll = Math.random();
    let sizeMult: number;
    if (roll < 0.34) {
      sizeMult = 0.12 + Math.random() * 0.38; // small candles
    } else if (roll < 0.78) {
      sizeMult = 0.55 + Math.random() * 0.75; // medium candles
    } else {
      sizeMult = 1.35 + Math.random() * 1.15; // big impulsive candles
    }

    const dir = Math.random() + trendBias > 0.5 ? 1 : -1;
    // Gentle mean reversion so price never drifts too far from basePrice
    const meanRevert = ((pair.basePrice - price) / baseScale) * 0.08;
    const step = (dir * sizeMult + meanRevert) * baseScale * 0.65;

    const open = price;
    let close = open + step;
    if (i === count - 1) {
      close = Number((pair.basePrice + (Math.random() - 0.5) * baseScale * 0.6).toFixed(pair.decimals));
    }

    const body = Math.abs(close - open);
    const wickScaleUp = Math.random() < 0.25 ? 1.4 : 0.65;
    const wickScaleDown = Math.random() < 0.25 ? 1.4 : 0.65;
    const wickUp = body * (0.2 + Math.random() * wickScaleUp) + baseScale * (0.04 + Math.random() * 0.22);
    const wickDown = body * (0.2 + Math.random() * wickScaleDown) + baseScale * (0.04 + Math.random() * 0.22);

    const high = Math.max(open, close) + wickUp;
    const low = Math.min(open, close) - wickDown;

    candles.push({
      time: t,
      open: Number(open.toFixed(pair.decimals)),
      high: Number(high.toFixed(pair.decimals)),
      low: Number(low.toFixed(pair.decimals)),
      close: Number(close.toFixed(pair.decimals)),
    });
    price = close;
  }

  return candles;
}

export const INITIAL_TOURNAMENTS: TournamentItem[] = [
  {
    id: 'trader-year-2026',
    title: 'Trader of the Year 2026',
    prizePool: '300000 $',
    entryFee: '50 $',
    duration: '1 month',
    participants: 14820,
    status: 'ACTIVE NOW',
    bannerImage: '/assets/cropped/tournament_star_trophy.png',
    description:
      'Compete across all OTC and major FX pairs over 30 days. Top 100 traders share the $300,000 prize pool with instant rebuy support.',
    joined: false,
  },
  {
    id: 'neon-cup-sprint',
    title: 'Weekend Turbo Cup',
    prizePool: '25000 $',
    entryFee: '5 $',
    duration: '2 days',
    participants: 4210,
    status: 'ACTIVE NOW',
    bannerImage: '/assets/cropped/tournament_2_preview.png',
    gradientClass: 'from-[#07157a] via-[#1333b5] to-[#08176b]',
    description:
      'High-speed 48-hour trading sprint focused on 1-minute expirations. Top 30 leaderboard positions receive cash prizes.',
    joined: false,
  },
  {
    id: 'crazy-wednesday',
    title: 'Crazy Wednesday',
    prizePool: '5000 $',
    entryFee: '2 $',
    duration: '24 hours',
    participants: 2980,
    status: 'ACTIVE NOW',
    gradientClass: 'from-[#162755] via-[#1e438a] to-[#0e2046]',
    description:
      'Mid-week fast tournament with low entry fee and rapid leaderboard climbs. Unlimited rebuys during the first 12 hours.',
    joined: false,
  },
  {
    id: 'pro-league-masters',
    title: 'Pro League Masters',
    prizePool: '50000 $',
    entryFee: '25 $',
    duration: '2 weeks',
    participants: 6150,
    status: 'ACTIVE NOW',
    gradientClass: 'from-[#122a40] via-[#12556b] to-[#0f2538]',
    description:
      'Two-week precision championship for experienced traders. Balanced starting demo tournament balance of $1,000.',
    joined: false,
  },
  {
    id: 'free-friday-battle',
    title: 'Free Friday Battle',
    prizePool: '1000 $',
    entryFee: 'Free',
    duration: '12 hours',
    participants: 9410,
    status: 'ACTIVE NOW',
    gradientClass: 'from-[#182948] via-[#263f73] to-[#142038]',
    description:
      'Zero entry fee community tournament open to every verified account. Build tournament capital and win real balance rewards.',
    joined: false,
  },
  {
    id: 'autumn-grand-prix',
    title: 'Autumn Grand Prix',
    prizePool: '100000 $',
    entryFee: '20 $',
    duration: '1 month',
    participants: 18300,
    status: 'COMPLETED',
    gradientClass: 'from-[#22283a] via-[#2f364d] to-[#1e2230]',
    description: 'Completed seasonal championship. Final leaderboard archived.',
    joined: false,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Trader of the Year 2026 is still on!',
    body: "There's still time to join and compete for a share of the $300,000 prize pool.",
    linkText: 'Join Trader of the Year —',
    timestamp: '10/12/2026 15:44',
    timeAgo: 'an hour ago',
    unread: true,
    iconType: 'warning',
    bannerImage: '/assets/cropped/notif_race_banner.png',
    actionScreen: 'tournaments',
  },
];

export const INITIAL_SIGNALS: SignalItem[] = [
  { id: 'sig-1', symbol: 'CAD/CHF (OTC)', direction: 'buy', timeframe: '1m', strength: 3, timeAgo: 'Just now', payout: 92 },
  { id: 'sig-2', symbol: 'EUR/USD (OTC)', direction: 'sell', timeframe: '5m', strength: 2, timeAgo: '1 min ago', payout: 90 },
  { id: 'sig-3', symbol: 'USD/BDT (OTC)', direction: 'buy', timeframe: '1m', strength: 3, timeAgo: '2 min ago', payout: 94 },
  { id: 'sig-4', symbol: 'GBP/JPY (OTC)', direction: 'buy', timeframe: '2m', strength: 2, timeAgo: '4 min ago', payout: 91 },
  { id: 'sig-5', symbol: 'Gold (OTC)', direction: 'sell', timeframe: '5m', strength: 3, timeAgo: '6 min ago', payout: 89 },
];

export const FAQ_DATABASE = [
  {
    q: 'How do I start trading on a Demo or Live account?',
    a: 'Tap the account selector in the top-left bar to switch seamlessly between your $10,000 Demo balance and Live account. You can replenish your Demo balance anytime with one click.',
  },
  {
    q: 'What is a Pending Trade?',
    a: 'Toggle PENDING TRADE to schedule an automatic Buy or Sell order when the market hits your target price or selected execution time.',
  },
  {
    q: 'How are payouts calculated?',
    a: 'Each asset displays its profitability percentage (e.g., 92%). If your trade closes in the money, your payout equals Investment + (Investment × Payout %). For a $100 trade at 92%, payout is $192.',
  },
  {
    q: 'How long do deposits and withdrawals take?',
    a: 'Deposits credit instantly across cards, crypto, and local payment rails. Verified account withdrawals are processed within 1–24 hours.',
  },
];

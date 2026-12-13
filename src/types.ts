export type AccountType = 'LIVE' | 'DEMO';

export type AppScreen = 'chart' | 'help' | 'profile' | 'tournaments' | 'more';

export type AuthTab = 'login' | 'registration';

export type LanguageCode = 'EN' | 'BN' | 'ES' | 'HI';

export type ChartType = 'candles' | 'area' | 'bars';

export type TimeframeOption = '5s' | '15s' | '1m' | '5m';

export interface AssetPair {
  id: string;
  symbol: string;
  shortLabel: string;
  category: 'Currencies' | 'Crypto' | 'Commodities' | 'Stocks';
  isOtc: boolean;
  payout: number;
  basePrice: number;
  decimals: number;
  baseCountry: string;
  quoteCountry: string;
  change24h: number;
}

export interface Candle {
  time: number; // unix seconds
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface Trade {
  id: string;
  pairId: string;
  symbol: string;
  direction: 'buy' | 'sell';
  amount: number;
  payoutPct: number;
  entryPrice: number;
  closePrice?: number;
  openedAt: number; // ms
  expiresAt: number; // ms
  accountType: AccountType;
  status: 'active' | 'won' | 'lost';
  profit: number;
  isPending?: boolean;
  triggerPrice?: number;
}

export interface TournamentItem {
  id: string;
  title: string;
  prizePool: string;
  entryFee: string;
  duration: string;
  participants: number;
  status: 'ACTIVE NOW' | 'COMPLETED';
  bannerImage?: string;
  gradientClass?: string;
  description: string;
  joined?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  linkText?: string;
  timestamp: string;
  timeAgo: string;
  unread: boolean;
  iconType: 'warning' | 'star';
  bannerImage?: string;
  actionScreen?: AppScreen;
}

export interface SignalItem {
  id: string;
  symbol: string;
  direction: 'buy' | 'sell';
  timeframe: string;
  strength: number; // 1..3
  timeAgo: string;
  payout: number;
}

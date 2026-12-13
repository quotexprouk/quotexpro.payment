import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Flame,
  HelpCircle,
  Hexagon,
  Loader2,
  Moon,
  Sun,
  Ticket,
  Wallet,
  X,
} from 'lucide-react';

export type DepositTab = 'POPULAR' | 'E-PAY' | 'CRYPTO';

export interface PaymentMethodItem {
  id: string;
  name: string;
  minAmount: number;
  logoSrc?: string;
  badgeText?: string;
  badgeBg?: string;
  networkTag?: 'TRC-20' | 'BEP-20' | 'ERC-20' | 'Polygon' | 'Arbitrum' | 'Optimism' | 'TON';
  category: 'epay' | 'crypto';
  unavailable?: boolean;
}

interface PromoCodeOption {
  code: string;
  bonusPct: number;
  minDeposit: number;
}

const PROMO_CODES: PromoCodeOption[] = [
  { code: 'QUOTEX50%', bonusPct: 50, minDeposit: 20 },
  { code: 'QUOTEX100%', bonusPct: 100, minDeposit: 30 },
  { code: 'QUOTEX150%', bonusPct: 150, minDeposit: 50 },
  { code: 'QUOTEX200%', bonusPct: 200, minDeposit: 100 },
];

const BINANCE_UID = '944437260';
const BINANCE_QR_IMAGE = '/assets/cropped/personal_binance_qr.png';
const DEFAULT_ORDER_ID = '137499117';

const NETWORK_DEPOSIT_INFO = {
  TRC20: {
    networkLabel: 'TRX Tron (TRC20)',
    address: 'TGNiHN8u7av53nrbNL29rXJu5jrpG1cAbA',
    qrSrc: '/assets/cropped/qr_usdt_trc20.png',
  },
  BEP20: {
    networkLabel: 'BSC BNB Smart Chain (BEP20)',
    address: '0x2e6861df5ff8c1f87a8df62e9fb7a2bda48daedd',
    qrSrc: '/assets/cropped/qr_usdt_bep20.png',
  },
  ERC20: {
    networkLabel: 'ETH Ethereum (ERC20)',
    address: '0x2e6861df5ff8c1f87a8df62e9fb7a2bda48daedd',
    qrSrc: '/assets/cropped/qr_usdt_erc20.png',
  },
};

const POPULAR_METHODS: PaymentMethodItem[] = [
  {
    id: 'binance-pay',
    name: 'Binance Pay',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_binance.png',
    category: 'crypto',
  },
  {
    id: 'bkash-p2c',
    name: 'Bkash (P2C)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_bkash.png',
    category: 'epay',
    unavailable: true,
  },
  {
    id: 'nagad-p2c',
    name: 'Nagad (P2C)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_nagad.png',
    category: 'epay',
    unavailable: true,
  },
  {
    id: 'usdt-bep20',
    name: 'USDT (BEP-20)',
    minAmount: 20,
    logoSrc: '/assets/cropped/pay_usdt_bep20.png',
    networkTag: 'BEP-20',
    category: 'crypto',
  },
  {
    id: 'bybit-pay',
    name: 'Bybit Pay',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_bybit.png',
    category: 'crypto',
  },
  {
    id: 'usdt-trc20',
    name: 'USDT (TRC-20)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_usdt_trc20.png',
    networkTag: 'TRC-20',
    category: 'crypto',
  },
  {
    id: 'kucoin-pay',
    name: 'Kucoin Pay',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_kucoin.png',
    category: 'crypto',
  },
  {
    id: 'usdt-erc20',
    name: 'USDT (ERC-20)',
    minAmount: 50,
    logoSrc: '/assets/cropped/pay_usdt_erc20.png',
    networkTag: 'ERC-20',
    category: 'crypto',
  },
];

const EPAY_METHODS: PaymentMethodItem[] = [
  {
    id: 'bkash-p2c',
    name: 'Bkash (P2C)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_bkash.png',
    category: 'epay',
    unavailable: true,
  },
  {
    id: 'nagad-p2c',
    name: 'Nagad (P2C)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_nagad.png',
    category: 'epay',
    unavailable: true,
  },
];

const CRYPTO_METHODS: PaymentMethodItem[] = [
  {
    id: 'bybit-pay',
    name: 'Bybit Pay',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_bybit.png',
    category: 'crypto',
  },
  {
    id: 'binance-pay',
    name: 'Binance Pay',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_binance.png',
    category: 'crypto',
  },
  {
    id: 'usdt-trc20',
    name: 'USDT (TRC-20)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_usdt_trc20.png',
    networkTag: 'TRC-20',
    category: 'crypto',
  },
  {
    id: 'usdt-erc20',
    name: 'USDT (ERC-20)',
    minAmount: 50,
    logoSrc: '/assets/cropped/pay_usdt_erc20.png',
    networkTag: 'ERC-20',
    category: 'crypto',
  },
  {
    id: 'usdt-polygon',
    name: 'USDT (Polygon)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_usdt_polygon.png',
    networkTag: 'Polygon',
    category: 'crypto',
  },
  {
    id: 'usdc-erc20',
    name: 'USDC (ERC-20)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_usdc_erc20.png',
    networkTag: 'ERC-20',
    category: 'crypto',
  },
  {
    id: 'usdc-polygon',
    name: 'USDC (Polygon)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_usdc_polygon.png',
    networkTag: 'Polygon',
    category: 'crypto',
  },
  {
    id: 'usdc-bep20',
    name: 'USDC (BEP-20)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_usdc_bep20.png',
    networkTag: 'BEP-20',
    category: 'crypto',
  },
  {
    id: 'kucoin-pay',
    name: 'Kucoin Pay',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_kucoin.png',
    category: 'crypto',
  },
  {
    id: 'usdt-bep20',
    name: 'USDT (BEP-20)',
    minAmount: 20,
    logoSrc: '/assets/cropped/pay_usdt_bep20.png',
    networkTag: 'BEP-20',
    category: 'crypto',
  },
  {
    id: 'usdc-trc20',
    name: 'USDC (TRC-20)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_usdt_trc20.png',
    networkTag: 'TRC-20',
    category: 'crypto',
  },
  {
    id: 'usdt-arbitrum',
    name: 'USDT (Arbitrum)',
    minAmount: 10,
    badgeText: 'ARB',
    badgeBg: '#2D374B',
    networkTag: 'Arbitrum',
    category: 'crypto',
  },
  {
    id: 'usdt-optimism',
    name: 'USDT (Optimism)',
    minAmount: 10,
    badgeText: 'OP',
    badgeBg: '#FF0420',
    networkTag: 'Optimism',
    category: 'crypto',
  },
  {
    id: 'usdt-ton',
    name: 'USDT (TON)',
    minAmount: 10,
    badgeText: 'TON',
    badgeBg: '#0098EA',
    networkTag: 'TON',
    category: 'crypto',
  },
  {
    id: 'btc',
    name: 'Bitcoin (BTC)',
    minAmount: 20,
    badgeText: '₿',
    badgeBg: '#F7931A',
    category: 'crypto',
  },
  {
    id: 'eth',
    name: 'Ethereum (ETH)',
    minAmount: 20,
    badgeText: 'Ξ',
    badgeBg: '#627EEA',
    networkTag: 'ERC-20',
    category: 'crypto',
  },
  {
    id: 'bnb-bep20',
    name: 'BNB (BEP-20)',
    minAmount: 10,
    logoSrc: '/assets/cropped/pay_binance.png',
    networkTag: 'BEP-20',
    category: 'crypto',
  },
  {
    id: 'ltc',
    name: 'Litecoin (LTC)',
    minAmount: 10,
    badgeText: 'Ł',
    badgeBg: '#345D9D',
    category: 'crypto',
  },
  {
    id: 'trx',
    name: 'Tron (TRX)',
    minAmount: 10,
    badgeText: 'TRX',
    badgeBg: '#EF0027',
    networkTag: 'TRC-20',
    category: 'crypto',
  },
  {
    id: 'sol',
    name: 'Solana (SOL)',
    minAmount: 10,
    badgeText: 'SOL',
    badgeBg: '#14F195',
    category: 'crypto',
  },
  {
    id: 'ton',
    name: 'Toncoin (TON)',
    minAmount: 10,
    badgeText: 'TON',
    badgeBg: '#0098EA',
    category: 'crypto',
  },
  {
    id: 'xrp',
    name: 'Ripple (XRP)',
    minAmount: 10,
    badgeText: 'XRP',
    badgeBg: '#23292F',
    category: 'crypto',
  },
  {
    id: 'doge',
    name: 'Dogecoin (DOGE)',
    minAmount: 10,
    badgeText: 'Ð',
    badgeBg: '#C2A633',
    category: 'crypto',
  },
  {
    id: 'pol',
    name: 'Polygon (POL)',
    minAmount: 10,
    badgeText: 'POL',
    badgeBg: '#8247E5',
    networkTag: 'Polygon',
    category: 'crypto',
  },
  {
    id: 'ada',
    name: 'Cardano (ADA)',
    minAmount: 10,
    badgeText: 'ADA',
    badgeBg: '#0033AD',
    category: 'crypto',
  },
  {
    id: 'avax',
    name: 'Avalanche (AVAX)',
    minAmount: 10,
    badgeText: 'AVAX',
    badgeBg: '#E84142',
    category: 'crypto',
  },
  {
    id: 'dash',
    name: 'Dash (DASH)',
    minAmount: 10,
    badgeText: 'D',
    badgeBg: '#008CE7',
    category: 'crypto',
  },
  {
    id: 'bch',
    name: 'Bitcoin Cash (BCH)',
    minAmount: 10,
    badgeText: 'BCH',
    badgeBg: '#0AC18E',
    category: 'crypto',
  },
];

function resolveMethodTarget(method: PaymentMethodItem) {
  if (method.networkTag === 'TRC-20') {
    return {
      mode: 'network' as const,
      ...NETWORK_DEPOSIT_INFO.TRC20,
    };
  }
  if (method.networkTag === 'BEP-20') {
    return {
      mode: 'network' as const,
      ...NETWORK_DEPOSIT_INFO.BEP20,
    };
  }
  if (
    method.networkTag === 'ERC-20' ||
    method.networkTag === 'Polygon' ||
    method.networkTag === 'Arbitrum' ||
    method.networkTag === 'Optimism'
  ) {
    return {
      mode: 'network' as const,
      ...NETWORK_DEPOSIT_INFO.ERC20,
      networkLabel:
        method.networkTag === 'ERC-20'
          ? NETWORK_DEPOSIT_INFO.ERC20.networkLabel
          : `${method.networkTag} (EVM)`,
    };
  }
  return {
    mode: 'uid' as const,
    networkLabel: 'Binance Pay (UID)',
    address: BINANCE_UID,
    qrSrc: BINANCE_QR_IMAGE,
  };
}

const BinanceLogoMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2.25 7.45 6.8l1.68 1.68L12 5.61l2.87 2.87 1.68-1.68L12 2.25Zm-7.68 7.68L2.64 11.6l1.68 1.68 1.68-1.68-1.68-1.67Zm15.36 0-1.68 1.67 1.68 1.68 1.68-1.68-1.68-1.67ZM12 9.12 9.12 12 12 14.88 14.88 12 12 9.12Zm-4.55 8.08L12 21.75l4.55-4.55-1.68-1.68L12 18.39l-2.87-2.87-1.68 1.68Z" />
  </svg>
);

const PaymentMethodLogo: React.FC<{ item: PaymentMethodItem }> = ({ item }) => {
  if (item.logoSrc) {
    return (
      <div className="w-10 h-10 flex items-center justify-center shrink-0">
        <img
          src={item.logoSrc}
          alt={item.name}
          referrerPolicy="no-referrer"
          className="w-9 h-9 object-contain select-none"
        />
      </div>
    );
  }

  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[11px] font-extrabold shrink-0 shadow-sm"
      style={{ backgroundColor: item.badgeBg || '#2B99FF' }}
    >
      {item.badgeText || item.name.slice(0, 3).toUpperCase()}
    </div>
  );
};

interface DepositViewProps {
  onClose: () => void;
}

export const DepositView: React.FC<DepositViewProps> = ({ onClose }) => {
  // 3-step flow: 'methods' -> 'details' (Amount & Bonus Code) -> 'qr' (Complete Payment QR/UID)
  const [step, setStep] = useState<'methods' | 'details' | 'qr'>('methods');
  const [activeTab, setActiveTab] = useState<DepositTab>('POPULAR');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodItem | null>(null);
  const [unavailableModal, setUnavailableModal] = useState<PaymentMethodItem | null>(null);

  // Step 2: Amount & Promo Code State
  const [amountInput, setAmountInput] = useState<string>('100');
  const [bonusExpanded, setBonusExpanded] = useState<boolean>(true);
  const [promoInput, setPromoInput] = useState<string>('QUOTEX50%');
  const [appliedPromo, setAppliedPromo] = useState<PromoCodeOption | null>(PROMO_CODES[0]);
  const [promoDropdownOpen, setPromoDropdownOpen] = useState<boolean>(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [termsModalOpen, setTermsModalOpen] = useState<boolean>(false);
  const [proceedLoading, setProceedLoading] = useState<boolean>(false);

  // Step 3: Bitnbox QR Checkout State
  const [expiresSec, setExpiresSec] = useState<number>(2 * 3600 + 58 * 60 + 58); // 02:58:58
  const [lightTheme, setLightTheme] = useState<boolean>(false);
  const [copiedTarget, setCopiedTarget] = useState<boolean>(false);
  const [howToOpen, setHowToOpen] = useState<boolean>(false);
  const [infoModal, setInfoModal] = useState<null | 'about' | 'privacy'>(null);
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
  const [txHash, setTxHash] = useState<string>('');
  const [paymentSubmitted, setPaymentSubmitted] = useState<boolean>(false);

  const numericAmount = Math.max(0, parseFloat(amountInput) || 0);

  // Live countdown timer while on Step 3 QR screen
  useEffect(() => {
    if (step !== 'qr') return;
    const id = setInterval(() => {
      setExpiresSec((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [step]);

  const formatHMS = (total: number) => {
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleCopyText = (val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedTarget(true);
    setTimeout(() => setCopiedTarget(false), 1800);
  };

  const handleSelectMethod = (method: PaymentMethodItem) => {
    if (method.unavailable) {
      setUnavailableModal(method);
      return;
    }
    setUnavailableModal(null);
    setSelectedMethod(method);
    const initialAmt = Math.max(100, method.minAmount);
    setAmountInput(String(initialAmt));
    setAppliedPromo(PROMO_CODES[0]);
    setPromoInput(PROMO_CODES[0].code);
    setPromoError(null);
    setPromoDropdownOpen(false);
    setProceedLoading(false);
    setStep('details');
  };

  const handleApplyPromoString = (raw: string, autoBumpAmount = false) => {
    const clean = raw.trim().toUpperCase();
    const matched = PROMO_CODES.find(
      (p) => p.code === clean || p.code.replace('%', '') === clean
    );
    if (!matched) {
      setAppliedPromo(null);
      setPromoError('Invalid promo code. Choose QUOTEX50%, QUOTEX100%, QUOTEX150%, or QUOTEX200%.');
      return;
    }

    const effectiveAmt = Math.max(numericAmount, autoBumpAmount ? matched.minDeposit : 0);
    if (autoBumpAmount && numericAmount < matched.minDeposit) {
      const targetAmt = Math.max(matched.minDeposit, selectedMethod?.minAmount || 10);
      setAmountInput(String(targetAmt));
    } else if (effectiveAmt < matched.minDeposit) {
      setAppliedPromo(null);
      setPromoError(`Minimum deposit for ${matched.code} is $${matched.minDeposit}.00.`);
      return;
    }

    setPromoInput(matched.code);
    setAppliedPromo(matched);
    setPromoError(null);
    setPromoDropdownOpen(false);
  };

  const handleAmountChange = (val: string) => {
    setAmountInput(val);
    const num = parseFloat(val) || 0;
    if (appliedPromo && num < appliedPromo.minDeposit) {
      setPromoError(`Minimum deposit for ${appliedPromo.code} is $${appliedPromo.minDeposit}.00.`);
    } else {
      setPromoError(null);
    }
  };

  const isPromoValid =
    appliedPromo !== null && numericAmount >= appliedPromo.minDeposit && (!selectedMethod || numericAmount >= selectedMethod.minAmount);

  const bonusDollarAmount = isPromoValid && appliedPromo ? (numericAmount * appliedPromo.bonusPct) / 100 : 0;
  const totalReceiveAmount = numericAmount + bonusDollarAmount;

  const handleProceedToPay = () => {
    if (!selectedMethod) return;
    if (numericAmount < selectedMethod.minAmount) {
      setAmountInput(String(selectedMethod.minAmount));
      return;
    }
    setProceedLoading(true);
    setTimeout(() => {
      setProceedLoading(false);
      setExpiresSec(2 * 3600 + 58 * 60 + 58);
      setPaymentSubmitted(false);
      setConfirmOpen(false);
      setHowToOpen(false);
      setTxHash('');
      setStep('qr');
    }, 1000);
  };

  const handleOpenBinanceApp = () => {
    try {
      const link = document.createElement('a');
      link.href = 'bnc://app.binance.com/mp/app';
      link.rel = 'noopener noreferrer';
      link.click();
    } catch {
      // ignore on desktop browsers without Binance handler
    }
    setConfirmOpen(true);
  };

  const renderMethodCard = (item: PaymentMethodItem) => (
    <button
      key={item.id}
      type="button"
      onClick={() => handleSelectMethod(item)}
      className={`w-full rounded-[8px] px-3.5 py-2.5 flex items-center justify-between gap-3 transition-all shadow-sm cursor-pointer text-left ${
        item.unavailable
          ? 'bg-white/90 hover:bg-white/95 opacity-80'
          : 'bg-white hover:bg-[#F3F6FA] active:scale-[0.996]'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className={item.unavailable ? 'grayscale opacity-75' : ''}>
          <PaymentMethodLogo item={item} />
        </div>
        <div className="min-w-0">
          <p className="text-[15px] font-medium text-[#1F2433] leading-tight truncate">
            {item.name}
          </p>
          <p className="text-[12px] text-[#8E95A5] leading-tight mt-0.5 font-mono-num">
            {item.unavailable ? 'Temporarily unavailable' : `Min. $${item.minAmount.toFixed(2)}`}
          </p>
        </div>
      </div>

      {item.unavailable ? (
        <span className="px-2 py-1 rounded bg-[#FEE4E2] text-[#D92D20] text-[10px] font-bold uppercase tracking-wide shrink-0">
          Unavailable
        </span>
      ) : (
        <ChevronRight className="w-4 h-4 text-[#B8BECB] shrink-0" />
      )}
    </button>
  );

  // ---------------- STEP 2: DEPOSIT AMOUNT & BONUS CODE SCREEN ----------------
  if (step === 'details' && selectedMethod) {
    const belowMethodMin = numericAmount < selectedMethod.minAmount;

    return (
      <div className="min-h-dvh w-full bg-[#1E2231] text-white flex flex-col">
        {/* Top Header matching market-qx.info Step 2 screenshot */}
        <header className="shrink-0 w-full max-w-xl mx-auto px-4 pt-3.5 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('methods')}
              className="w-7 h-7 rounded-full bg-[#2C3246] hover:bg-[#384059] flex items-center justify-center text-[#B4BAC9] hover:text-white transition-colors cursor-pointer"
              aria-label="Back to payment methods"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <h1 className="text-[19px] font-bold text-white tracking-tight">Deposit</h1>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-[#8C94AA] hover:text-white p-1 cursor-pointer transition-colors"
            aria-label="Close deposit"
          >
            <X className="w-6 h-6" />
          </button>
        </header>

        <div className="w-full max-w-xl mx-auto px-4">
          <div className="border-b border-dashed border-white/15 mb-3.5" />
        </div>

        <main className="flex-1 overflow-y-auto w-full max-w-xl mx-auto px-4 pb-6 space-y-3.5">
          {/* Selected Method White Summary Card */}
          <div className="bg-white rounded-lg px-4 py-3 text-[#1F2433] shadow-sm">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-dashed border-[#E2E6EE]">
              <div className="flex items-center gap-3 min-w-0">
                <PaymentMethodLogo item={selectedMethod} />
                <span className="text-[15px] font-semibold text-[#1F2433] truncate">
                  {selectedMethod.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStep('methods')}
                className="text-[12px] font-extrabold text-[#1086F7] hover:underline tracking-wide uppercase cursor-pointer shrink-0"
              >
                CHANGE
              </button>
            </div>

            <div className="pt-2.5 space-y-1 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#8E95A5]">Min amount:</span>
                <span className="font-semibold text-[#1F2433] font-mono-num">
                  ${selectedMethod.minAmount.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8E95A5]">Max amount:</span>
                <span className="font-semibold text-[#1F2433] font-mono-num">$50,000.00</span>
              </div>
            </div>
          </div>

          {/* Minimum Amount Warning Box */}
          <div className="bg-[#312B2A] border border-[#5B4837]/40 rounded-lg px-3.5 py-2.5 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5 fill-[#F59E0B] stroke-[#312B2A]" />
            <p className="text-[13px] text-[#E6E9F0] leading-snug">
              <span className="font-bold text-white">
                Minimum amount &ndash; {selectedMethod.minAmount} $.
              </span>{' '}
              Smaller payments won&apos;t be credited.
            </p>
          </div>

          {/* Floating Label Deposit Amount Input + Presets */}
          <div className="space-y-2.5 pt-1">
            <div className="relative">
              <label className="absolute -top-2 left-3 px-1 bg-[#1E2231] text-[11px] font-medium text-[#9BA3B8] z-10">
                Deposit amount
              </label>
              <div
                className={`h-12 rounded-lg border bg-[#222738] px-3.5 flex items-center justify-between transition-colors ${
                  belowMethodMin
                    ? 'border-[#E95B4D]'
                    : 'border-[#3E465C] focus-within:border-[#1086F7]'
                }`}
              >
                <input
                  type="number"
                  min={selectedMethod.minAmount}
                  value={amountInput}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="w-full bg-transparent text-[16px] font-semibold font-mono-num text-white focus:outline-none"
                />
                <span className="text-sm font-semibold text-[#7A849E] pl-2">$</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[150, 200, 300, 500].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleAmountChange(String(preset))}
                  className={`h-9 rounded-md text-[13px] font-bold font-mono-num transition-colors cursor-pointer ${
                    numericAmount === preset
                      ? 'bg-[#3A4259] text-white border border-[#5B6787]'
                      : 'bg-[#2B3144] hover:bg-[#343B52] text-[#D5DAE7]'
                  }`}
                >
                  {preset} $
                </button>
              ))}
            </div>
          </div>

          {/* Bonus Code Card */}
          <div className="bg-[#252A3B] border border-white/[0.06] rounded-lg p-3.5 space-y-3 relative">
            <button
              type="button"
              onClick={() => setBonusExpanded(!bonusExpanded)}
              className="w-full flex items-center justify-between gap-2 cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Ticket className="w-5 h-5 text-[#E05342] shrink-0" />
                <span className="text-[14px] font-bold text-white">Bonus Code</span>
                {isPromoValid && appliedPromo && (
                  <span className="px-2 py-0.5 rounded bg-[#184838] text-[#1CE07B] text-[10px] font-extrabold tracking-wide uppercase truncate">
                    +{appliedPromo.bonusPct}% BONUS &middot; WITHDRAW ANYTIME
                  </span>
                )}
              </div>
              {bonusExpanded ? (
                <ChevronUp className="w-4 h-4 text-[#2B99FF] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#2B99FF] shrink-0" />
              )}
            </button>

            {bonusExpanded && (
              <div className="space-y-2.5 pt-1 relative">
                {/* Floating Label Promo Input + Dropdown */}
                <div className="relative">
                  <label className="absolute -top-2 left-3 px-1 bg-[#252A3B] text-[11px] font-medium text-[#9BA3B8] z-10">
                    Your promo code
                  </label>
                  <div className="h-12 rounded-lg border border-[#3E465C] focus-within:border-[#1086F7] bg-[#222738] px-3 flex items-center gap-2.5">
                    <Ticket className="w-4 h-4 text-[#1086F7] shrink-0" />
                    <input
                      type="text"
                      value={promoInput}
                      onFocus={() => setPromoDropdownOpen(true)}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoDropdownOpen(true);
                      }}
                      placeholder="Select or enter code"
                      className="flex-1 bg-transparent text-[14px] font-semibold text-white placeholder-[#737C96] focus:outline-none uppercase"
                    />
                    {promoInput ? (
                      <div className="flex items-center gap-1.5 shrink-0">
                        {(!appliedPromo || appliedPromo.code !== promoInput.trim().toUpperCase()) && (
                          <button
                            type="button"
                            onClick={() => handleApplyPromoString(promoInput, false)}
                            className="text-xs font-bold text-[#1086F7] hover:text-[#4AA8FF] px-1.5 py-1 cursor-pointer"
                          >
                            Apply
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setPromoInput('');
                            setAppliedPromo(null);
                            setPromoError(null);
                            setPromoDropdownOpen(true);
                          }}
                          className="w-5 h-5 rounded-full bg-[#4E566E] hover:bg-[#626C88] text-white flex items-center justify-center cursor-pointer"
                          aria-label="Clear promo code"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleApplyPromoString(promoInput, false)}
                        className="text-xs font-bold text-[#1086F7] hover:text-[#4AA8FF] pl-2 border-l border-white/10 cursor-pointer"
                      >
                        Apply
                      </button>
                    )}
                  </div>

                  {/* Promo Dropdown List matching uploaded screenshot */}
                  {promoDropdownOpen && (
                    <div className="mt-1.5 rounded-lg bg-[#383F51] border border-[#4E5770] shadow-2xl overflow-hidden divide-y divide-white/[0.08] z-30">
                      {PROMO_CODES.map((opt) => (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => handleApplyPromoString(opt.code, true)}
                          className="w-full px-3.5 py-2.5 text-left hover:bg-[#434B60] transition-colors cursor-pointer"
                        >
                          <p className="text-[13px] font-bold text-white">{opt.code}</p>
                          <p className="text-[12px] text-[#C8CFDE] leading-snug mt-0.5">
                            <span className="font-bold text-white">+{opt.bonusPct}% BONUS</span> if
                            you deposit{' '}
                            <span className="font-bold text-white">
                              ${opt.minDeposit.toFixed(2)}
                            </span>{' '}
                            or more. Withdraw anytime
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <p className="text-[11px] text-[#8C94AA]">
                  By using the bonus, you agree to the{' '}
                  <button
                    type="button"
                    onClick={() => setTermsModalOpen(true)}
                    className="text-[#1086F7] hover:underline cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>
                </p>

                {promoError && (
                  <div className="rounded-lg bg-[#3A2729] border border-[#E95B4D]/40 px-3 py-2 text-[12px] text-[#FF9E94]">
                    {promoError}
                  </div>
                )}

                {/* Green Promo Confirmation Box matching User's Exact Copy */}
                {isPromoValid && appliedPromo && !promoError && (
                  <div className="rounded-lg bg-[#1A3B33] border border-[#0FAF59]/35 px-3.5 py-2.5 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#0FAF59] shrink-0 mt-0.5 fill-[#0FAF59] stroke-[#1A3B33]" />
                    <p className="text-[12.5px] font-medium text-[#E4F7EC] leading-snug">
                      Promo code applied successfully. You will get a {appliedPromo.bonusPct}%
                      bonus. You will withdraw your bonus anytime.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Second Amber Warning Card */}
          <div className="bg-[#312B2A] border border-[#5B4837]/40 rounded-lg px-3.5 py-2.5 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5 fill-[#F59E0B] stroke-[#312B2A]" />
            <p className="text-[13px] text-[#E6E9F0] leading-snug">
              A new address is generated for each transaction. Do not reuse.
            </p>
          </div>

          {/* Bonus Summary + Proceed to Pay Button */}
          <div className="pt-1 space-y-2.5">
            {isPromoValid && appliedPromo && (
              <div className="flex items-center justify-between text-[13px]">
                <span className="flex items-center gap-1.5 text-[#9BA3B8]">
                  <Ticket className="w-3.5 h-3.5 text-[#1086F7]" />
                  <span>Bonus {appliedPromo.bonusPct}%</span>
                </span>
                <span className="font-bold font-mono-num text-white">
                  +${bonusDollarAmount.toFixed(2)}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#9BA3B8]">You will receive</span>
              <span className="text-[16px] font-bold font-mono-num text-white">
                ${totalReceiveAmount.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              disabled={proceedLoading || belowMethodMin}
              onClick={handleProceedToPay}
              className={`w-full h-12 rounded-lg font-bold text-[15px] text-white flex items-center justify-center gap-2 transition-all shadow-[0_6px_20px_rgba(16,134,247,0.3)] ${
                proceedLoading || belowMethodMin
                  ? 'bg-[#1086F7]/75 cursor-not-allowed'
                  : 'bg-[#1086F7] hover:bg-[#1E92FF] active:scale-[0.995] cursor-pointer'
              }`}
            >
              {proceedLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Loading payment page...</span>
                </>
              ) : (
                <span>Proceed to Pay</span>
              )}
            </button>
          </div>
        </main>

        {termsModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-[#252A3B] border border-white/10 rounded-2xl p-5 space-y-3 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold">Bonus Terms &amp; Conditions</h3>
                <button
                  type="button"
                  onClick={() => setTermsModalOpen(false)}
                  className="text-[#9BA3B8] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-[#C7D1DF] leading-relaxed">
                Promo codes QUOTEX50% (min $20), QUOTEX100% (min $30), QUOTEX150% (min $50), and
                QUOTEX200% (min $100) credit your bonus immediately upon deposit confirmation and
                allow withdrawing your bonus anytime.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------------- STEP 3: BITNBOX COMPLETE PAYMENT QR & UID SCREEN ----------------
  if (step === 'qr' && selectedMethod) {
    const target = resolveMethodTarget(selectedMethod);
    const bgPage = lightTheme ? 'bg-[#F3F5F8] text-[#141923]' : 'bg-[#0F1622] text-white';
    const cardBg = lightTheme
      ? 'bg-white border border-[#E3E8F0] shadow-sm'
      : 'bg-[#1A2230] border border-white/[0.03]';
    const mutedText = lightTheme ? 'text-[#68758A]' : 'text-[#909FB4]';

    return (
      <div className={`min-h-dvh w-full flex flex-col justify-between transition-colors ${bgPage}`}>
        <div className="w-full max-w-[480px] mx-auto px-4 pt-4 pb-6 flex-1 flex flex-col justify-between">
          <div>
            {/* Top Bar: "Quotex" on left, "EN" + Sun theme icon on right */}
            <header className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className={`p-1 -ml-1 rounded-md cursor-pointer transition-colors ${
                    lightTheme ? 'text-[#3A4559] hover:bg-black/5' : 'text-[#909FB4] hover:text-white'
                  }`}
                  aria-label="Back to deposit details"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="text-[16px] font-medium tracking-tight">Quotex</span>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="text-sm font-medium">EN</span>
                <button
                  type="button"
                  onClick={() => setLightTheme(!lightTheme)}
                  className={`p-1 rounded-md cursor-pointer transition-colors ${
                    lightTheme ? 'text-[#1F2433] hover:bg-black/5' : 'text-white hover:bg-white/10'
                  }`}
                  aria-label="Toggle checkout theme"
                >
                  {lightTheme ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className={`p-1 rounded-md cursor-pointer transition-colors ${
                    lightTheme ? 'text-[#68758A] hover:text-black' : 'text-[#909FB4] hover:text-white'
                  }`}
                  aria-label="Close deposit"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Card 1: Complete payment + Countdown */}
            <div className={`${cardBg} rounded-xl px-5 py-5 text-center mb-3.5`}>
              <h1 className="text-[22px] font-semibold tracking-tight">Complete payment</h1>
              <p className={`text-[13px] mt-1 font-mono-num ${mutedText}`}>
                Payment expires in {formatHMS(expiresSec)}
              </p>
            </div>

            {/* Card 2: Exact Cropped Binance QR Box + "How to pay with Binance (?)" */}
            <div className={`${cardBg} rounded-xl px-5 py-6 flex flex-col items-center mb-3.5`}>
              <div className="bg-white rounded-2xl p-2.5 w-[186px] h-[186px] flex items-center justify-center shadow-md">
                <img
                  src={target.qrSrc}
                  alt={`${selectedMethod.name} QR Code`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain select-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setHowToOpen(true)}
                className={`mt-4 flex items-center gap-1.5 text-[13px] font-medium cursor-pointer hover:underline ${mutedText}`}
              >
                <span>How to pay with Binance</span>
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>

            {/* Card 3: Total amount / Merchant / Network or UID / Deposit Address / Order ID */}
            <div className={`${cardBg} rounded-xl px-5 py-4 space-y-2.5 mb-3.5 text-[14px]`}>
              <div className="flex items-center justify-between gap-2">
                <span className={mutedText}>Total amount</span>
                <span className="font-medium font-mono-num">{numericAmount} USDT</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className={mutedText}>Merchant</span>
                <span className="font-medium">Quotex</span>
              </div>

              {target.mode === 'network' ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className={mutedText}>Network</span>
                    <span className="font-medium text-right">{target.networkLabel}</span>
                  </div>
                  <div className="pt-1 border-t border-white/[0.06]">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[12px] ${mutedText}`}>Deposit Address</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(target.address)}
                        className="flex items-center gap-1 text-[12px] font-semibold text-[#F3BA2F] hover:underline cursor-pointer"
                      >
                        {copiedTarget ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0FAF59]" />
                            <span className="text-[#0FAF59]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="font-mono-num text-[12px] break-all leading-snug text-[#F3BA2F]">
                      {target.address}
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <span className={mutedText}>Binance UID</span>
                  <button
                    type="button"
                    onClick={() => handleCopyText(BINANCE_UID)}
                    className="flex items-center gap-1.5 font-medium font-mono-num hover:text-[#F3BA2F] transition-colors cursor-pointer"
                  >
                    <span>{BINANCE_UID}</span>
                    {copiedTarget ? (
                      <Check className="w-3.5 h-3.5 text-[#0FAF59]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-75" />
                    )}
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <span className={mutedText}>Order ID</span>
                <span className="font-medium font-mono-num">{DEFAULT_ORDER_ID}</span>
              </div>
            </div>

            {/* Card 4: Description */}
            <div className={`${cardBg} rounded-xl px-5 py-4 mb-5`}>
              <p className={`text-[13px] mb-1 ${mutedText}`}>Description</p>
              <p className="text-[14px] font-medium">
                Quotex Deposit ID: {DEFAULT_ORDER_ID}
                {isPromoValid && appliedPromo ? ` (${appliedPromo.code})` : ''}
              </p>
            </div>

            {/* Footer Caption matching screenshot */}
            <div className={`text-center text-[12px] space-y-2 mb-5 ${mutedText}`}>
              <p>Payment experience powered by Bitnbox</p>
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setInfoModal('about')}
                  className="underline underline-offset-2 hover:opacity-80 cursor-pointer"
                >
                  About
                </button>
                <button
                  type="button"
                  onClick={() => setInfoModal('privacy')}
                  className="underline underline-offset-2 hover:opacity-80 cursor-pointer"
                >
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Gold "Open Binance App" CTA Button matching screenshot */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleOpenBinanceApp}
              className="w-full h-[52px] rounded-xl bg-[#F3BA2F] hover:bg-[#FFD04B] active:scale-[0.995] text-[#11161F] font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(243,186,47,0.22)] transition-all cursor-pointer"
            >
              <BinanceLogoMark className="w-5 h-5" />
              <span>Open Binance App</span>
            </button>
          </div>
        </div>

        {/* "How to pay with Binance" Help Modal */}
        {howToOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-[#1A2230] border border-white/10 rounded-2xl p-5 space-y-4 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold">How to pay with Binance</h3>
                <button
                  type="button"
                  onClick={() => setHowToOpen(false)}
                  className="text-[#909FB4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {target.mode === 'network' ? (
                <ol className="space-y-2.5 text-xs text-[#C7D1DF] leading-relaxed list-decimal list-inside">
                  <li>Open Binance App &rarr; Wallets &rarr; Withdraw USDT.</li>
                  <li>
                    Select network{' '}
                    <span className="text-[#F3BA2F] font-bold">{target.networkLabel}</span>.
                  </li>
                  <li>
                    Scan the QR code or paste address{' '}
                    <span className="text-white font-mono-num break-all">{target.address}</span>.
                  </li>
                  <li>
                    Send <span className="text-white font-bold font-mono-num">{numericAmount} USDT</span>{' '}
                    and submit confirmation.
                  </li>
                </ol>
              ) : (
                <ol className="space-y-2.5 text-xs text-[#C7D1DF] leading-relaxed list-decimal list-inside">
                  <li>Open your Binance App and tap Pay / Scan QR, or choose Send via UID.</li>
                  <li>
                    Scan the QR code on screen or enter Binance UID{' '}
                    <span className="text-[#F3BA2F] font-mono-num font-bold">{BINANCE_UID}</span>.
                  </li>
                  <li>
                    Enter <span className="text-white font-bold font-mono-num">{numericAmount} USDT</span>{' '}
                    and confirm the payment.
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => handleCopyText(target.address)}
                className="w-full h-10 rounded-xl bg-[#253044] hover:bg-[#2E3B54] text-xs font-bold text-[#F3BA2F] flex items-center justify-center gap-2 cursor-pointer px-3"
              >
                {copiedTarget ? (
                  <>
                    <Check className="w-4 h-4 text-[#0FAF59]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {target.mode === 'network' ? `Copy Address` : `Copy Binance UID: ${BINANCE_UID}`}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Payment Confirmation Modal after clicking "Open Binance App" */}
        {confirmOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-[#1A2230] border border-white/10 rounded-2xl p-5 space-y-4 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold">
                  {paymentSubmitted ? 'Payment Submitted' : 'Binance Transfer Confirmation'}
                </h3>
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  className="text-[#909FB4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {paymentSubmitted ? (
                <div className="text-center space-y-3 py-2">
                  <CheckCircle2 className="w-11 h-11 text-[#0FAF59] mx-auto" />
                  <p className="text-sm text-[#D5DAE7] leading-relaxed">
                    Your <span className="font-bold text-white">{numericAmount} USDT</span> deposit
                    {isPromoValid && appliedPromo
                      ? ` (+${appliedPromo.bonusPct}% Bonus = $${totalReceiveAmount.toFixed(2)})`
                      : ''}{' '}
                    via <span className="font-semibold text-[#F3BA2F]">{target.networkLabel}</span>{' '}
                    has been submitted for verification.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full h-11 rounded-xl bg-[#0FAF59] hover:bg-[#13BF63] text-white font-bold text-sm cursor-pointer"
                  >
                    Return to Chart
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-[#0F1622] rounded-xl p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#909FB4]">
                        {target.mode === 'network' ? `${target.networkLabel} Address` : `Binance UID`}
                      </p>
                      <p className="text-xs font-bold font-mono-num text-[#F3BA2F] truncate">
                        {target.address}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyText(target.address)}
                      className="px-3 py-1.5 rounded-lg bg-[#F3BA2F] text-[#11161F] text-xs font-bold cursor-pointer shrink-0"
                    >
                      {copiedTarget ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs text-[#909FB4] mb-1">
                      TxID / Binance Order ID (Optional)
                    </label>
                    <input
                      type="text"
                      value={txHash}
                      onChange={(e) => setTxHash(e.target.value)}
                      placeholder="Paste TxID or Binance Order ID"
                      className="w-full h-10 px-3 rounded-xl bg-[#0F1622] border border-[#2C374C] text-sm text-white placeholder-[#66748B] focus:outline-none focus:border-[#F3BA2F]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setPaymentSubmitted(true)}
                    className="w-full h-11 rounded-xl bg-[#0FAF59] hover:bg-[#13BF63] text-white font-bold text-sm cursor-pointer"
                  >
                    I Have Completed Payment
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* About / Privacy Policy Modal */}
        {infoModal && (
          <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-[#1A2230] border border-white/10 rounded-2xl p-5 space-y-3 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold capitalize">
                  {infoModal === 'about' ? 'About Bitnbox Pay' : 'Privacy Policy'}
                </h3>
                <button
                  type="button"
                  onClick={() => setInfoModal(null)}
                  className="text-[#909FB4] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-[#C7D1DF] leading-relaxed">
                {infoModal === 'about'
                  ? 'Bitnbox Checkout routes deposits directly to your verified Binance Pay UID and Binance network wallet addresses with instant confirmation.'
                  : 'All payment details and order references remain strictly between your Binance App and Quotex Pro deposit ledger.'}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------------- STEP 1: PAYMENT METHODS SELECTION SCREEN ----------------
  return (
    <div className="min-h-dvh w-full bg-[#1E2231] text-white flex flex-col">
      {/* Top "Deposit" + "X" Header matching Screenshot 1 */}
      <header className="shrink-0 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-3 flex items-center justify-between">
        <h1 className="text-[20px] font-bold text-white tracking-tight">Deposit</h1>
        <button
          type="button"
          onClick={onClose}
          className="text-[#8C94AA] hover:text-white p-1 cursor-pointer transition-colors"
          aria-label="Close deposit"
        >
          <X className="w-6 h-6" />
        </button>
      </header>

      {/* Subtle dashed divider right below header matching Screenshot 1 */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
        <div className="border-b border-dashed border-white/15 mb-4" />
      </div>

      {/* Category Tabs: POPULAR | E-PAY | CRYPTO */}
      <div className="shrink-0 w-full max-w-4xl mx-auto px-4 sm:px-6 pb-4">
        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('POPULAR')}
            className={`rounded-[6px] py-2.5 px-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'POPULAR'
                ? 'bg-[#0FAF59] text-white shadow-md'
                : 'bg-[#292F41] text-white border border-white/[0.06] hover:bg-[#31384D]'
            }`}
          >
            <Flame className="w-4 h-4 fill-current" />
            <span className="text-[11px] sm:text-xs font-extrabold tracking-wide uppercase">
              POPULAR
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('E-PAY')}
            className={`rounded-[6px] py-2.5 px-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'E-PAY'
                ? 'bg-[#0FAF59] text-white shadow-md'
                : 'bg-[#292F41] text-white border border-white/[0.06] hover:bg-[#31384D]'
            }`}
          >
            <Wallet className="w-4 h-4 fill-current" />
            <span className="text-[11px] sm:text-xs font-extrabold tracking-wide uppercase">
              E-PAY
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('CRYPTO')}
            className={`rounded-[6px] py-2.5 px-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
              activeTab === 'CRYPTO'
                ? 'bg-[#0FAF59] text-white shadow-md'
                : 'bg-[#292F41] text-white border border-white/[0.06] hover:bg-[#31384D]'
            }`}
          >
            <Hexagon className="w-4 h-4 fill-current" />
            <span className="text-[11px] sm:text-xs font-extrabold tracking-wide uppercase">
              CRYPTO
            </span>
          </button>
        </div>
      </div>

      {/* Scrollable Sections matching Screenshots 1, 2, 3 */}
      <main className="flex-1 overflow-y-auto w-full max-w-4xl mx-auto px-4 sm:px-6 pb-8 space-y-6">
        {activeTab === 'POPULAR' && (
          <section>
            <h2 className="text-[18px] font-bold text-white mb-3">
              Popular in your region ({POPULAR_METHODS.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {POPULAR_METHODS.map(renderMethodCard)}
            </div>
          </section>
        )}

        {(activeTab === 'POPULAR' || activeTab === 'E-PAY') && (
          <section>
            <h2 className="text-[18px] font-bold text-white mb-3">
              E-Pay ({EPAY_METHODS.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {EPAY_METHODS.map(renderMethodCard)}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-[18px] font-bold text-white mb-3">
            Crypto ({CRYPTO_METHODS.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {CRYPTO_METHODS.map(renderMethodCard)}
          </div>
        </section>
      </main>

      {/* Temporary Unavailable Modal for Bkash (P2C) & Nagad (P2C) */}
      {unavailableModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#242938] border border-white/10 rounded-2xl p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {unavailableModal.name} Temporary Unavailable
              </h3>
              <p className="text-xs text-[#9BA3B8] mt-1.5 leading-relaxed">
                This local E-Pay channel is temporarily undergoing maintenance. Please use{' '}
                <span className="text-white font-semibold">Binance Pay</span> or{' '}
                <span className="text-white font-semibold">USDT (TRC-20 / BEP-20 / ERC-20)</span>{' '}
                for instant deposit.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => handleSelectMethod(POPULAR_METHODS[0])}
                className="w-full h-11 rounded-xl bg-[#F3BA2F] hover:bg-[#FFD04B] text-[#11161F] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <BinanceLogoMark className="w-4 h-4" />
                <span>Pay with Binance Pay</span>
              </button>
              <button
                type="button"
                onClick={() => setUnavailableModal(null)}
                className="w-full h-10 rounded-xl bg-[#32384D] hover:bg-[#3D455E] text-white font-semibold text-xs cursor-pointer"
              >
                Choose Another Method
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

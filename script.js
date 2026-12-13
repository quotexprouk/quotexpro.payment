// Quotex Pro — Standalone 3-File Edition (index.html + style.css + script.js)

const BINANCE_UID = '944437260';
const BINANCE_QR_IMAGE = 'assets/cropped/personal_binance_qr.png';
const DEFAULT_ORDER_ID = '137499117';

const NETWORK_DEPOSIT_INFO = {
  TRC20: {
    networkLabel: 'TRX Tron (TRC20)',
    address: 'TGNiHN8u7av53nrbNL29rXJu5jrpG1cAbA',
    qrSrc: 'assets/cropped/qr_usdt_trc20.png',
  },
  BEP20: {
    networkLabel: 'BSC BNB Smart Chain (BEP20)',
    address: '0x2e6861df5ff8c1f87a8df62e9fb7a2bda48daedd',
    qrSrc: 'assets/cropped/qr_usdt_bep20.png',
  },
  ERC20: {
    networkLabel: 'ETH Ethereum (ERC20)',
    address: '0x2e6861df5ff8c1f87a8df62e9fb7a2bda48daedd',
    qrSrc: 'assets/cropped/qr_usdt_erc20.png',
  },
};

const PROMO_CODES = [
  { code: 'QUOTEX50%', bonusPct: 50, minDeposit: 20 },
  { code: 'QUOTEX100%', bonusPct: 100, minDeposit: 30 },
  { code: 'QUOTEX150%', bonusPct: 150, minDeposit: 50 },
  { code: 'QUOTEX200%', bonusPct: 200, minDeposit: 100 },
];

const ASSET_PAIR = {
  id: 'cad-chf',
  symbol: 'CAD/CHF (OTC)',
  shortLabel: 'CAD/CHF (...',
  payout: 92,
  basePrice: 0.61761,
  decimals: 5,
};

const POPULAR_METHODS = [
  { id: 'binance-pay', name: 'Binance Pay', minAmount: 10, logoSrc: 'assets/cropped/pay_binance.png' },
  { id: 'bkash-p2c', name: 'Bkash (P2C)', minAmount: 10, logoSrc: 'assets/cropped/pay_bkash.png', unavailable: true },
  { id: 'nagad-p2c', name: 'Nagad (P2C)', minAmount: 10, logoSrc: 'assets/cropped/pay_nagad.png', unavailable: true },
  { id: 'usdt-bep20', name: 'USDT (BEP-20)', minAmount: 20, logoSrc: 'assets/cropped/pay_usdt_bep20.png', networkTag: 'BEP-20' },
  { id: 'bybit-pay', name: 'Bybit Pay', minAmount: 10, logoSrc: 'assets/cropped/pay_bybit.png' },
  { id: 'usdt-trc20', name: 'USDT (TRC-20)', minAmount: 10, logoSrc: 'assets/cropped/pay_usdt_trc20.png', networkTag: 'TRC-20' },
  { id: 'kucoin-pay', name: 'Kucoin Pay', minAmount: 10, logoSrc: 'assets/cropped/pay_kucoin.png' },
  { id: 'usdt-erc20', name: 'USDT (ERC-20)', minAmount: 50, logoSrc: 'assets/cropped/pay_usdt_erc20.png', networkTag: 'ERC-20' },
];

const EPAY_METHODS = [
  { id: 'bkash-p2c', name: 'Bkash (P2C)', minAmount: 10, logoSrc: 'assets/cropped/pay_bkash.png', unavailable: true },
  { id: 'nagad-p2c', name: 'Nagad (P2C)', minAmount: 10, logoSrc: 'assets/cropped/pay_nagad.png', unavailable: true },
];

const CRYPTO_METHODS = [
  { id: 'bybit-pay', name: 'Bybit Pay', minAmount: 10, logoSrc: 'assets/cropped/pay_bybit.png' },
  { id: 'binance-pay', name: 'Binance Pay', minAmount: 10, logoSrc: 'assets/cropped/pay_binance.png' },
  { id: 'usdt-trc20', name: 'USDT (TRC-20)', minAmount: 10, logoSrc: 'assets/cropped/pay_usdt_trc20.png', networkTag: 'TRC-20' },
  { id: 'usdt-erc20', name: 'USDT (ERC-20)', minAmount: 50, logoSrc: 'assets/cropped/pay_usdt_erc20.png', networkTag: 'ERC-20' },
  { id: 'usdt-polygon', name: 'USDT (Polygon)', minAmount: 10, logoSrc: 'assets/cropped/pay_usdt_polygon.png', networkTag: 'Polygon' },
  { id: 'usdc-erc20', name: 'USDC (ERC-20)', minAmount: 10, logoSrc: 'assets/cropped/pay_usdc_erc20.png', networkTag: 'ERC-20' },
  { id: 'usdc-polygon', name: 'USDC (Polygon)', minAmount: 10, logoSrc: 'assets/cropped/pay_usdc_polygon.png', networkTag: 'Polygon' },
  { id: 'usdc-bep20', name: 'USDC (BEP-20)', minAmount: 10, logoSrc: 'assets/cropped/pay_usdc_bep20.png', networkTag: 'BEP-20' },
  { id: 'kucoin-pay', name: 'Kucoin Pay', minAmount: 10, logoSrc: 'assets/cropped/pay_kucoin.png' },
  { id: 'usdt-bep20', name: 'USDT (BEP-20)', minAmount: 20, logoSrc: 'assets/cropped/pay_usdt_bep20.png', networkTag: 'BEP-20' },
  { id: 'usdc-trc20', name: 'USDC (TRC-20)', minAmount: 10, logoSrc: 'assets/cropped/pay_usdt_trc20.png', networkTag: 'TRC-20' },
  { id: 'usdt-arbitrum', name: 'USDT (Arbitrum)', minAmount: 10, badgeText: 'ARB', badgeBg: '#2D374B', networkTag: 'Arbitrum' },
  { id: 'usdt-optimism', name: 'USDT (Optimism)', minAmount: 10, badgeText: 'OP', badgeBg: '#FF0420', networkTag: 'Optimism' },
  { id: 'usdt-ton', name: 'USDT (TON)', minAmount: 10, badgeText: 'TON', badgeBg: '#0098EA', networkTag: 'TON' },
  { id: 'btc', name: 'Bitcoin (BTC)', minAmount: 20, badgeText: '₿', badgeBg: '#F7931A' },
  { id: 'eth', name: 'Ethereum (ETH)', minAmount: 20, badgeText: 'Ξ', badgeBg: '#627EEA', networkTag: 'ERC-20' },
  { id: 'bnb-bep20', name: 'BNB (BEP-20)', minAmount: 10, logoSrc: 'assets/cropped/pay_binance.png', networkTag: 'BEP-20' },
  { id: 'ltc', name: 'Litecoin (LTC)', minAmount: 10, badgeText: 'Ł', badgeBg: '#345D9D' },
  { id: 'trx', name: 'Tron (TRX)', minAmount: 10, badgeText: 'TRX', badgeBg: '#EF0027', networkTag: 'TRC-20' },
  { id: 'sol', name: 'Solana (SOL)', minAmount: 10, badgeText: 'SOL', badgeBg: '#14F195' },
  { id: 'ton', name: 'Toncoin (TON)', minAmount: 10, badgeText: 'TON', badgeBg: '#0098EA' },
  { id: 'xrp', name: 'Ripple (XRP)', minAmount: 10, badgeText: 'XRP', badgeBg: '#23292F' },
  { id: 'doge', name: 'Dogecoin (DOGE)', minAmount: 10, badgeText: 'Ð', badgeBg: '#C2A633' },
  { id: 'pol', name: 'Polygon (POL)', minAmount: 10, badgeText: 'POL', badgeBg: '#8247E5', networkTag: 'Polygon' },
  { id: 'ada', name: 'Cardano (ADA)', minAmount: 10, badgeText: 'ADA', badgeBg: '#0033AD' },
  { id: 'avax', name: 'Avalanche (AVAX)', minAmount: 10, badgeText: 'AVAX', badgeBg: '#E84142' },
  { id: 'dash', name: 'Dash (DASH)', minAmount: 10, badgeText: 'D', badgeBg: '#008CE7' },
  { id: 'bch', name: 'Bitcoin Cash (BCH)', minAmount: 10, badgeText: 'BCH', badgeBg: '#0AC18E' },
];

const TOURNAMENTS = [
  {
    id: 'trader-year-2026',
    title: 'Trader of the Year 2026',
    prizePool: '300000 $',
    entryFee: '50 $',
    duration: '1 month',
    participants: 14820,
    status: 'ACTIVE NOW',
    bannerImage: 'assets/cropped/tournament_star_trophy.png',
    description: 'Compete across all OTC and major FX pairs over 30 days. Top 100 traders share the $300,000 prize pool with instant rebuy support.',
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
    bannerImage: 'assets/cropped/tournament_2_preview.png',
    description: 'High-speed 48-hour trading sprint focused on 1-minute expirations. Top 30 leaderboard positions receive cash prizes.',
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
    description: 'Mid-week fast tournament with low entry fee and rapid leaderboard climbs.',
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
    description: 'Two-week precision championship for experienced traders.',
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
    description: 'Zero entry fee community tournament open to every verified account.',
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
    description: 'Completed seasonal championship. Final leaderboard archived.',
    joined: false,
  },
];

const FAQ_DATABASE = [
  { q: 'How do I activate my Quotex Pro account?', a: 'Tap Deposit to select Binance Pay or USDT (TRC-20, BEP-20, ERC-20), apply a promo code if desired, and complete the transfer.' },
  { q: 'What promo codes are available?', a: 'QUOTEX50% (min $20), QUOTEX100% (min $30), QUOTEX150% (min $50), and QUOTEX200% (min $100) — withdraw your bonus anytime.' },
  { q: 'How are payouts calculated?', a: 'Each asset displays its profitability percentage (e.g., 92%). Winning trades pay Investment + (Investment × Payout %).' },
  { q: 'How long do deposits take?', a: 'Crypto and Binance Pay deposits credit shortly after confirmation.' },
];

// ---------------- APP STATE ----------------
const state = {
  screen: 'chart', // 'chart' | 'help' | 'tournaments'
  notificationsOpen: false,
  notifUnread: 1,
  depositGateVisible: false,
  depositOpen: false,
  depositStep: 'methods', // 'methods' | 'details' | 'qr'
  depositTab: 'POPULAR',
  selectedMethod: null,
  depositAmount: 100,
  promoExpanded: true,
  promoInput: 'QUOTEX50%',
  appliedPromo: PROMO_CODES[0],
  promoDropdownOpen: false,
  promoError: null,
  proceedLoading: false,
  qrExpiresSec: 2 * 3600 + 58 * 60 + 58,
  bitnboxLight: false,
  helpSubMode: 'main',
  tournTab: 'ACTIVE',
  promoBannerVisible: true,
  promoCollapsed: false,
};

// ---------------- RANDOMIZED CANDLE ENGINE ----------------
function generateInitialCandles(count = 120, intervalSec = 60) {
  const nowSec = Math.floor(Date.now() / 1000);
  const endSec = nowSec - (nowSec % intervalSec);
  const list = [];
  const baseScale = ASSET_PAIR.basePrice * 0.00135;
  let price = ASSET_PAIR.basePrice + (Math.random() - 0.5) * baseScale * 4;
  let trendBias = (Math.random() - 0.5) * 0.35;

  for (let i = 0; i < count; i++) {
    const t = endSec - (count - 1 - i) * intervalSec;
    if (i % 6 === 0 || Math.random() < 0.18) {
      trendBias = (Math.random() - 0.5) * 0.55;
    }
    const roll = Math.random();
    const sizeMult =
      roll < 0.34
        ? 0.12 + Math.random() * 0.38
        : roll < 0.78
        ? 0.55 + Math.random() * 0.75
        : 1.35 + Math.random() * 1.15;

    const dir = Math.random() + trendBias > 0.5 ? 1 : -1;
    const meanRevert = ((ASSET_PAIR.basePrice - price) / baseScale) * 0.08;
    const step = (dir * sizeMult + meanRevert) * baseScale * 0.65;

    const open = price;
    let close = open + step;
    if (i === count - 1) {
      close = Number((ASSET_PAIR.basePrice + (Math.random() - 0.5) * baseScale * 0.6).toFixed(ASSET_PAIR.decimals));
    }

    const body = Math.abs(close - open);
    const wickUp = body * (0.2 + Math.random() * (Math.random() < 0.25 ? 1.4 : 0.65)) + baseScale * (0.04 + Math.random() * 0.22);
    const wickDown = body * (0.2 + Math.random() * (Math.random() < 0.25 ? 1.4 : 0.65)) + baseScale * (0.04 + Math.random() * 0.22);

    list.push({
      time: t,
      open: Number(open.toFixed(ASSET_PAIR.decimals)),
      high: Number((Math.max(open, close) + wickUp).toFixed(ASSET_PAIR.decimals)),
      low: Number((Math.min(open, close) - wickDown).toFixed(ASSET_PAIR.decimals)),
      close: Number(close.toFixed(ASSET_PAIR.decimals)),
    });
    price = close;
  }
  return list;
}

let candles = generateInitialCandles(120, 60);
let currentPrice = candles[candles.length - 1].close;
let animatedPrice = currentPrice;
let yMinSmooth = null;
let yMaxSmooth = null;
let panFloat = 0;
let panVelocity = 0;
let visibleCount = window.innerWidth >= 960 ? 56 : window.innerWidth >= 640 ? 40 : 26;
let isDragging = false;
let dragLastX = 0;
let hoverPos = null;
let momentum = 0;
let volRegime = 1;

// ---------------- HELPERS ----------------
const $ = (id) => document.getElementById(id);

function openDepositFlow() {
  state.depositGateVisible = true;
  state.depositOpen = true;
  state.depositStep = 'methods';
  renderAll();
}

function closeDepositFlow() {
  state.depositOpen = false;
  state.screen = 'chart';
  renderAll();
}

function resolveNetworkInfo(method) {
  if (method.networkTag === 'TRC-20') return { mode: 'network', ...NETWORK_DEPOSIT_INFO.TRC20 };
  if (method.networkTag === 'BEP-20') return { mode: 'network', ...NETWORK_DEPOSIT_INFO.BEP20 };
  if (
    method.networkTag === 'ERC-20' ||
    method.networkTag === 'Polygon' ||
    method.networkTag === 'Arbitrum' ||
    method.networkTag === 'Optimism'
  ) {
    return {
      mode: 'network',
      ...NETWORK_DEPOSIT_INFO.ERC20,
      networkLabel: method.networkTag === 'ERC-20' ? NETWORK_DEPOSIT_INFO.ERC20.networkLabel : `${method.networkTag} (EVM)`,
    };
  }
  return { mode: 'uid', networkLabel: 'Binance Pay (UID)', address: BINANCE_UID, qrSrc: BINANCE_QR_IMAGE };
}

function copyTextWithFeedback(text, labelEl, defaultText) {
  navigator.clipboard?.writeText(text).catch(() => {});
  if (labelEl) {
    labelEl.textContent = 'Copied!';
    setTimeout(() => {
      labelEl.textContent = defaultText;
    }, 1700);
  }
}

// ---------------- RENDERING FUNCTIONS ----------------
function renderAll() {
  // 1. Main Shell Blur (1% blur only when on Chart screen and overlays/deposit closed)
  const shell = $('appShell');
  const blurred = state.screen === 'chart' && !state.notificationsOpen && !state.depositOpen;
  shell.classList.toggle('chart-blurred', blurred);

  // 2. Deposit Gate Modal visibility
  const gate = $('depositGateModal');
  const showGate = state.depositGateVisible && state.screen === 'chart' && !state.notificationsOpen && !state.depositOpen;
  gate.classList.toggle('hidden', !showGate);

  // 3. Notifications Badge & Overlay
  $('bellBadge').classList.toggle('hidden', state.notifUnread <= 0);
  $('bellBadge').textContent = String(state.notifUnread);
  $('notificationsOverlay').classList.toggle('hidden', !state.notificationsOpen);

  // 4. Active Nav Highlighting
  ['chart', 'help', 'tournaments'].forEach((name) => {
    const r = $(`rail-${name}`);
    const m = $(`mob-${name}`);
    if (r) r.classList.toggle('active', state.screen === name);
    if (m) m.classList.toggle('active', state.screen === name);
  });

  // 5. Screen Switching
  const mainVp = $('mainViewport');
  mainVp.classList.toggle('chart-layout', state.screen === 'chart');
  $('chartScreenView').classList.toggle('hidden', state.screen !== 'chart');
  $('tradePanelView').classList.toggle('hidden', state.screen !== 'chart');
  $('helpScreenView').classList.toggle('hidden', state.screen !== 'help');
  $('tournamentsScreenView').classList.toggle('hidden', state.screen !== 'tournaments');

  if (state.screen === 'help') renderHelpView();
  if (state.screen === 'tournaments') renderTournamentsView();

  // 6. Deposit Screens
  $('depositStep1And2').classList.toggle('hidden', !state.depositOpen || state.depositStep === 'qr');
  $('depositStep3Qr').classList.toggle('hidden', !state.depositOpen || state.depositStep !== 'qr');
  if (state.depositOpen) {
    if (state.depositStep === 'qr') renderDepositStep3();
    else renderDepositStep1Or2();
  }
}

function renderMethodCardHtml(item) {
  const logoHtml = item.logoSrc
    ? `<div class="method-logo-box"><img src="${item.logoSrc}" alt="${item.name}" /></div>`
    : `<div class="method-badge-circle" style="background:${item.badgeBg || '#2B99FF'}">${item.badgeText || item.name.slice(0, 3).toUpperCase()}</div>`;

  return `
    <button type="button" class="method-card ${item.unavailable ? 'unavailable' : ''}" data-method-id="${item.id}">
      <div class="method-left">
        <div style="${item.unavailable ? 'filter:grayscale(1);opacity:0.75;' : ''}">${logoHtml}</div>
        <div>
          <p class="method-name">${item.name}</p>
          <p class="method-min font-mono-num">${item.unavailable ? 'Temporarily unavailable' : `Min. $${item.minAmount.toFixed(2)}`}</p>
        </div>
      </div>
      ${
        item.unavailable
          ? `<span class="unavail-pill">Unavailable</span>`
          : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B8BECB" stroke-width="2.2"><path d="m9 18 6-6-6-6"/></svg>`
      }
    </button>
  `;
}

function findMethodById(id) {
  return [...POPULAR_METHODS, ...EPAY_METHODS, ...CRYPTO_METHODS].find((m) => m.id === id) || POPULAR_METHODS[0];
}

function renderDepositStep1Or2() {
  const container = $('depositStep1And2');

  if (state.depositStep === 'methods') {
    const tabBtn = (tab, label, iconSvg) => `
      <button type="button" class="deposit-tab-btn ${state.depositTab === tab ? 'active' : ''}" data-dep-tab="${tab}">
        ${iconSvg}
        <span>${label}</span>
      </button>
    `;

    let sectionsHtml = '';
    if (state.depositTab === 'POPULAR') {
      sectionsHtml += `
        <h2 class="deposit-sec-title">Popular in your region (${POPULAR_METHODS.length})</h2>
        <div class="method-grid">${POPULAR_METHODS.map(renderMethodCardHtml).join('')}</div>
      `;
    }
    if (state.depositTab === 'POPULAR' || state.depositTab === 'E-PAY') {
      sectionsHtml += `
        <h2 class="deposit-sec-title">E-Pay (${EPAY_METHODS.length})</h2>
        <div class="method-grid">${EPAY_METHODS.map(renderMethodCardHtml).join('')}</div>
      `;
    }
    sectionsHtml += `
      <h2 class="deposit-sec-title">Crypto (${CRYPTO_METHODS.length})</h2>
      <div class="method-grid">${CRYPTO_METHODS.map(renderMethodCardHtml).join('')}</div>
    `;

    container.innerHTML = `
      <header class="deposit-header">
        <h1 class="subview-title">Deposit</h1>
        <button type="button" class="icon-close-btn" id="depCloseBtn" aria-label="Close deposit">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </header>
      <div class="deposit-dashed-wrap"><div class="deposit-dashed-rule"></div></div>
      <div class="deposit-tabs-wrap">
        <div class="deposit-tabs-grid">
          ${tabBtn('POPULAR', 'POPULAR', '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s4 4.2 4 8.5a4 4 0 1 1-8 0c0-2.5 1.3-5.1 4-8.5z"/></svg>')}
          ${tabBtn('E-PAY', 'E-PAY', '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2h-5a3 3 0 0 0 0 6h5v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z"/></svg>')}
          ${tabBtn('CRYPTO', 'CRYPTO', '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/></svg>')}
        </div>
      </div>
      <div class="deposit-scroll">${sectionsHtml}</div>
    `;

    $('depCloseBtn').onclick = closeDepositFlow;
    container.querySelectorAll('[data-dep-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.depositTab = btn.dataset.depTab;
        renderDepositStep1Or2();
      };
    });
    container.querySelectorAll('[data-method-id]').forEach((btn) => {
      btn.onclick = () => selectDepositMethod(findMethodById(btn.dataset.methodId));
    });
    return;
  }

  // Step 2: Deposit Amount & Bonus Code Screen
  const m = state.selectedMethod || POPULAR_METHODS[0];
  const amt = Math.max(0, Number(state.depositAmount) || 0);
  const promoValid = state.appliedPromo && amt >= state.appliedPromo.minDeposit && amt >= m.minAmount;
  const bonusDollar = promoValid ? (amt * state.appliedPromo.bonusPct) / 100 : 0;
  const totalReceive = amt + bonusDollar;

  const logoHtml = m.logoSrc
    ? `<div class="method-logo-box"><img src="${m.logoSrc}" alt="${m.name}" /></div>`
    : `<div class="method-badge-circle" style="background:${m.badgeBg || '#2B99FF'}">${m.badgeText || m.name.slice(0, 3).toUpperCase()}</div>`;

  container.innerHTML = `
    <header class="deposit-header narrow">
      <div style="display:flex;align-items:center;gap:12px;">
        <button type="button" class="deposit-back-circle" id="step2BackBtn" aria-label="Back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h1 class="subview-title" style="font-size:19px;">Deposit</h1>
      </div>
      <button type="button" class="icon-close-btn" id="depCloseBtn2" aria-label="Close deposit">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </header>
    <div class="deposit-dashed-wrap narrow"><div class="deposit-dashed-rule" style="margin-bottom:14px;"></div></div>

    <div class="deposit-scroll narrow">
      <div class="step2-summary-card">
        <div class="step2-summary-top">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            ${logoHtml}
            <span style="font-size:15px;font-weight:600;color:#1F2433;">${m.name}</span>
          </div>
          <button type="button" class="change-link-btn" id="step2ChangeBtn">CHANGE</button>
        </div>
        <div class="step2-limits">
          <div class="step2-limit-row">
            <span style="color:#8E95A5;">Min amount:</span>
            <span class="font-mono-num" style="font-weight:600;">$${m.minAmount.toFixed(2)}</span>
          </div>
          <div class="step2-limit-row">
            <span style="color:#8E95A5;">Max amount:</span>
            <span class="font-mono-num" style="font-weight:600;">$50,000.00</span>
          </div>
        </div>
      </div>

      <div class="amber-warn-box">
        <span style="width:17px;height:17px;border-radius:9999px;background:#F59E0B;color:#312B2A;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">!</span>
        <p><strong style="color:#fff;">Minimum amount &ndash; ${m.minAmount} $.</strong> Smaller payments won't be credited.</p>
      </div>

      <div class="float-field">
        <span class="float-label">Deposit amount</span>
        <div class="float-input-box" style="${amt < m.minAmount ? 'border-color:#E95B4D;' : ''}">
          <input type="number" id="step2AmountInput" min="${m.minAmount}" value="${state.depositAmount}" class="font-mono-num" />
          <span style="color:#7A849E;font-weight:600;">$</span>
        </div>
      </div>

      <div class="amount-presets-4">
        ${[150, 200, 300, 500]
          .map(
            (p) =>
              `<button type="button" class="amt-preset-btn font-mono-num ${amt === p ? 'active' : ''}" data-preset-amt="${p}">${p} $</button>`
          )
          .join('')}
      </div>

      <div class="bonus-card">
        <button type="button" class="bonus-head-btn" id="bonusToggleBtn">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E05342" stroke-width="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>
            <span style="font-size:14px;font-weight:700;color:#fff;">Bonus Code</span>
            ${
              promoValid
                ? `<span class="bonus-pill-tag">+${state.appliedPromo.bonusPct}% BONUS &middot; WITHDRAW ANYTIME</span>`
                : ''
            }
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2B99FF" stroke-width="2.4">
            ${state.promoExpanded ? '<path d="m18 15-6-6-6 6"/>' : '<path d="m6 9 6 6 6-6"/>'}
          </svg>
        </button>

        ${
          state.promoExpanded
            ? `
          <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">
            <div class="float-field" style="margin-bottom:0;">
              <span class="float-label card-bg">Your promo code</span>
              <div class="float-input-box">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1086F7" stroke-width="2" style="flex-shrink:0;"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>
                <input type="text" id="promoCodeInput" value="${state.promoInput}" placeholder="Select or enter code" style="text-transform:uppercase;" />
                ${
                  state.promoInput
                    ? `<button type="button" id="promoApplyBtn" style="font-size:12px;font-weight:700;color:#1086F7;padding:4px 6px;">Apply</button>
                       <button type="button" id="promoClearBtn" style="width:20px;height:20px;border-radius:9999px;background:#4E566E;color:#fff;font-size:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">✕</button>`
                    : `<button type="button" id="promoApplyBtn" style="font-size:12px;font-weight:700;color:#1086F7;padding-left:8px;border-left:1px solid rgba(255,255,255,0.1);">Apply</button>`
                }
              </div>
              ${
                state.promoDropdownOpen
                  ? `<div class="promo-dropdown">
                      ${PROMO_CODES.map(
                        (opt) => `
                        <button type="button" class="promo-opt-btn" data-pick-promo="${opt.code}">
                          <p style="font-size:13px;font-weight:700;color:#fff;">${opt.code}</p>
                          <p style="font-size:12px;color:#C8CFDE;margin-top:2px;">
                            <strong style="color:#fff;">+${opt.bonusPct}% BONUS</strong> if you deposit <strong style="color:#fff;">$${opt.minDeposit.toFixed(2)}</strong> or more. Withdraw anytime
                          </p>
                        </button>`
                      ).join('')}
                    </div>`
                  : ''
              }
            </div>

            <p style="font-size:11px;color:#8C94AA;">
              By using the bonus, you agree to the <button type="button" id="termsBtn" style="color:#1086F7;font-size:11px;">Terms &amp; Conditions</button>
            </p>

            ${state.promoError ? `<div class="promo-error-box">${state.promoError}</div>` : ''}

            ${
              promoValid && !state.promoError
                ? `<div class="promo-green-box">
                    <span style="width:17px;height:17px;border-radius:9999px;background:#0FAF59;color:#1A3B33;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">!</span>
                    <p>Promo code applied successfully. You will get a ${state.appliedPromo.bonusPct}% bonus. You will withdraw your bonus anytime.</p>
                  </div>`
                : ''
            }
          </div>
        `
            : ''
        }
      </div>

      <div class="amber-warn-box">
        <span style="width:17px;height:17px;border-radius:9999px;background:#F59E0B;color:#312B2A;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">!</span>
        <p>A new address is generated for each transaction. Do not reuse.</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;">
        ${
          promoValid
            ? `<div style="display:flex;justify-content:space-between;font-size:13px;">
                <span style="color:#9BA3B8;">Bonus ${state.appliedPromo.bonusPct}%</span>
                <span class="font-mono-num" style="font-weight:700;color:#fff;">+$${bonusDollar.toFixed(2)}</span>
              </div>`
            : ''
        }
        <div style="display:flex;justify-content:space-between;font-size:14px;">
          <span style="color:#9BA3B8;">You will receive</span>
          <span class="font-mono-num" style="font-size:16px;font-weight:700;color:#fff;">$${totalReceive.toFixed(2)}</span>
        </div>

        <button type="button" class="proceed-pay-btn" id="proceedToPayBtn" ${
          state.proceedLoading || amt < m.minAmount ? 'disabled' : ''
        }>
          ${
            state.proceedLoading
              ? `<span class="spinner"></span><span>Loading payment page...</span>`
              : `<span>Proceed to Pay</span>`
          }
        </button>
      </div>
    </div>
  `;

  $('step2BackBtn').onclick = () => {
    state.depositStep = 'methods';
    renderDepositStep1Or2();
  };
  $('step2ChangeBtn').onclick = () => {
    state.depositStep = 'methods';
    renderDepositStep1Or2();
  };
  $('depCloseBtn2').onclick = closeDepositFlow;

  const amtEl = $('step2AmountInput');
  amtEl.oninput = (e) => {
    state.depositAmount = e.target.value;
    const num = Number(e.target.value) || 0;
    if (state.appliedPromo && num < state.appliedPromo.minDeposit) {
      state.promoError = `Minimum deposit for ${state.appliedPromo.code} is $${state.appliedPromo.minDeposit}.00.`;
    } else {
      state.promoError = null;
    }
    renderDepositStep1Or2();
    const freshEl = $('step2AmountInput');
    if (freshEl) {
      freshEl.focus();
      freshEl.setSelectionRange(freshEl.value.length, freshEl.value.length);
    }
  };

  container.querySelectorAll('[data-preset-amt]').forEach((btn) => {
    btn.onclick = () => {
      state.depositAmount = Number(btn.dataset.presetAmt);
      if (state.appliedPromo && state.depositAmount >= state.appliedPromo.minDeposit) {
        state.promoError = null;
      }
      renderDepositStep1Or2();
    };
  });

  $('bonusToggleBtn').onclick = () => {
    state.promoExpanded = !state.promoExpanded;
    renderDepositStep1Or2();
  };

  const pInput = $('promoCodeInput');
  if (pInput) {
    pInput.onfocus = () => {
      if (!state.promoDropdownOpen) {
        state.promoDropdownOpen = true;
        renderDepositStep1Or2();
        $('promoCodeInput')?.focus();
      }
    };
    pInput.oninput = (e) => {
      state.promoInput = e.target.value;
    };
  }

  const applyPromo = (raw, autoBump) => {
    const clean = (raw || '').trim().toUpperCase();
    const matched = PROMO_CODES.find((p) => p.code === clean || p.code.replace('%', '') === clean);
    if (!matched) {
      state.appliedPromo = null;
      state.promoError = 'Invalid promo code. Choose QUOTEX50%, QUOTEX100%, QUOTEX150%, or QUOTEX200%.';
      renderDepositStep1Or2();
      return;
    }
    const curAmt = Number(state.depositAmount) || 0;
    if (autoBump && curAmt < matched.minDeposit) {
      state.depositAmount = Math.max(matched.minDeposit, m.minAmount);
    } else if (!autoBump && curAmt < matched.minDeposit) {
      state.appliedPromo = null;
      state.promoError = `Minimum deposit for ${matched.code} is $${matched.minDeposit}.00.`;
      renderDepositStep1Or2();
      return;
    }
    state.promoInput = matched.code;
    state.appliedPromo = matched;
    state.promoError = null;
    state.promoDropdownOpen = false;
    renderDepositStep1Or2();
  };

  if ($('promoApplyBtn')) $('promoApplyBtn').onclick = () => applyPromo(state.promoInput, false);
  if ($('promoClearBtn')) {
    $('promoClearBtn').onclick = () => {
      state.promoInput = '';
      state.appliedPromo = null;
      state.promoError = null;
      state.promoDropdownOpen = true;
      renderDepositStep1Or2();
    };
  }
  container.querySelectorAll('[data-pick-promo]').forEach((btn) => {
    btn.onclick = () => applyPromo(btn.dataset.pickPromo, true);
  });

  if ($('termsBtn')) {
    $('termsBtn').onclick = () => {
      openGenericModal(
        'Bonus Terms & Conditions',
        `<p style="font-size:13px;color:#C7D1DF;line-height:1.5;">Promo codes QUOTEX50% (min $20), QUOTEX100% (min $30), QUOTEX150% (min $50), and QUOTEX200% (min $100) credit immediately upon deposit and allow withdrawing your bonus anytime.</p>`
      );
    };
  }

  $('proceedToPayBtn').onclick = () => {
    if (state.proceedLoading) return;
    state.proceedLoading = true;
    renderDepositStep1Or2();
    setTimeout(() => {
      state.proceedLoading = false;
      state.qrExpiresSec = 2 * 3600 + 58 * 60 + 58;
      state.depositStep = 'qr';
      renderAll();
    }, 1000);
  };
}

function renderDepositStep3() {
  const screen = $('depositStep3Qr');
  screen.classList.toggle('light', state.bitnboxLight);
  const m = state.selectedMethod || POPULAR_METHODS[0];
  const target = resolveNetworkInfo(m);
  const amt = Math.max(m.minAmount, Number(state.depositAmount) || 100);

  const h = Math.floor(state.qrExpiresSec / 3600);
  const min = Math.floor((state.qrExpiresSec % 3600) / 60);
  const sec = state.qrExpiresSec % 60;
  const hms = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;

  screen.innerHTML = `
    <div class="bitnbox-inner">
      <div>
        <header style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="qrBackBtn" style="padding:4px;" aria-label="Back">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 19-7-7 7-7M19 12H5"/></svg>
            </button>
            <span style="font-size:16px;font-weight:500;">Quotex</span>
          </div>
          <div style="display:flex;align-items:center;gap:14px;">
            <span style="font-size:14px;font-weight:500;">EN</span>
            <button type="button" id="qrThemeBtn" aria-label="Toggle theme">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
            </button>
            <button type="button" id="qrCloseBtn" aria-label="Close">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </header>

        <div class="bitnbox-card" style="text-align:center;">
          <h1 style="font-size:22px;font-weight:600;">Complete payment</h1>
          <p class="bitnbox-muted font-mono-num" id="qrCountdownEl" style="font-size:13px;margin-top:4px;">Payment expires in ${hms}</p>
        </div>

        <div class="bitnbox-card" style="display:flex;flex-direction:column;align-items:center;padding:24px 20px;">
          <div class="qr-white-box">
            <img src="${target.qrSrc}" alt="${m.name} QR Code" />
          </div>
          <button type="button" id="howToPayBtn" class="bitnbox-muted" style="margin-top:16px;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;">
            <span>How to pay with Binance</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/></svg>
          </button>
        </div>

        <div class="bitnbox-card" style="display:flex;flex-direction:column;gap:10px;font-size:14px;">
          <div style="display:flex;justify-content:space-between;">
            <span class="bitnbox-muted">Total amount</span>
            <span class="font-mono-num" style="font-weight:500;">${amt} USDT</span>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span class="bitnbox-muted">Merchant</span>
            <span style="font-weight:500;">Quotex</span>
          </div>
          ${
            target.mode === 'network'
              ? `<div style="display:flex;justify-content:space-between;">
                  <span class="bitnbox-muted">Network</span>
                  <span style="font-weight:500;">${target.networkLabel}</span>
                </div>
                <div style="padding-top:6px;border-top:1px solid rgba(255,255,255,0.08);">
                  <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                    <span class="bitnbox-muted" style="font-size:12px;">Deposit Address</span>
                    <button type="button" id="copyTargetBtn" style="font-size:12px;font-weight:700;color:#F3BA2F;">Copy</button>
                  </div>
                  <p class="font-mono-num" style="font-size:12px;word-break:break-all;color:#F3BA2F;">${target.address}</p>
                </div>`
              : `<div style="display:flex;justify-content:space-between;">
                  <span class="bitnbox-muted">Binance UID</span>
                  <button type="button" id="copyTargetBtn" class="font-mono-num" style="font-weight:600;color:#F3BA2F;">${BINANCE_UID} &nbsp;Copy</button>
                </div>`
          }
          <div style="display:flex;justify-content:space-between;">
            <span class="bitnbox-muted">Order ID</span>
            <span class="font-mono-num" style="font-weight:500;">${DEFAULT_ORDER_ID}</span>
          </div>
        </div>

        <div class="bitnbox-card">
          <p class="bitnbox-muted" style="font-size:13px;margin-bottom:4px;">Description</p>
          <p style="font-size:14px;font-weight:500;">Quotex Deposit ID: ${DEFAULT_ORDER_ID}${state.appliedPromo && amt >= state.appliedPromo.minDeposit ? ` (${state.appliedPromo.code})` : ''}</p>
        </div>

        <div class="bitnbox-muted" style="text-align:center;font-size:12px;margin:14px 0 18px;">
          <p>Payment experience powered by Bitnbox</p>
          <div style="display:flex;justify-content:center;gap:16px;margin-top:8px;">
            <button type="button" id="aboutPayBtn" class="bitnbox-muted" style="text-decoration:underline;font-size:12px;">About</button>
            <button type="button" id="privacyPayBtn" class="bitnbox-muted" style="text-decoration:underline;font-size:12px;">Privacy Policy</button>
          </div>
        </div>
      </div>

      <button type="button" class="open-binance-btn" id="openBinanceBtn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.25 7.45 6.8l1.68 1.68L12 5.61l2.87 2.87 1.68-1.68L12 2.25Zm-7.68 7.68L2.64 11.6l1.68 1.68 1.68-1.68-1.68-1.67Zm15.36 0-1.68 1.67 1.68 1.68 1.68-1.68-1.68-1.67ZM12 9.12 9.12 12 12 14.88 14.88 12 12 9.12Zm-4.55 8.08L12 21.75l4.55-4.55-1.68-1.68L12 18.39l-2.87-2.87-1.68 1.68Z"/></svg>
        <span>Open Binance App</span>
      </button>
    </div>
  `;

  $('qrBackBtn').onclick = () => {
    state.depositStep = 'details';
    renderAll();
  };
  $('qrThemeBtn').onclick = () => {
    state.bitnboxLight = !state.bitnboxLight;
    renderDepositStep3();
  };
  $('qrCloseBtn').onclick = closeDepositFlow;
  $('copyTargetBtn').onclick = () =>
    copyTextWithFeedback(target.address, $('copyTargetBtn'), target.mode === 'network' ? 'Copy' : `${BINANCE_UID} Copy`);

  $('howToPayBtn').onclick = () => {
    openGenericModal(
      'How to pay with Binance',
      `
        <ol style="font-size:12.5px;color:#C7D1DF;line-height:1.6;padding-left:18px;margin-bottom:14px;">
          <li>Open Binance App and tap Scan QR or Withdraw / Pay.</li>
          <li>${target.mode === 'network' ? `Select <strong>${target.networkLabel}</strong> and send to <strong>${target.address}</strong>.` : `Use Binance UID <strong style="color:#F3BA2F;">${BINANCE_UID}</strong>.`}</li>
          <li>Send <strong>${amt} USDT</strong> and confirm below.</li>
        </ol>
        <button type="button" id="modalCopyBtn" style="width:100%;height:40px;border-radius:10px;background:#F3BA2F;color:#11161F;font-weight:700;font-size:13px;">Copy ${target.mode === 'network' ? 'Address' : `UID: ${BINANCE_UID}`}</button>
      `
    );
    $('modalCopyBtn').onclick = () => copyTextWithFeedback(target.address, $('modalCopyBtn'), 'Copy');
  };

  $('aboutPayBtn').onclick = () =>
    openGenericModal('About Bitnbox Pay', '<p style="font-size:13px;color:#C7D1DF;line-height:1.5;">Direct Binance Pay UID and network wallet deposit checkout.</p>');
  $('privacyPayBtn').onclick = () =>
    openGenericModal('Privacy Policy', '<p style="font-size:13px;color:#C7D1DF;line-height:1.5;">All transfers happen directly inside your Binance App session.</p>');

  $('openBinanceBtn').onclick = () => {
    try {
      const a = document.createElement('a');
      a.href = 'bnc://app.binance.com/mp/app';
      a.click();
    } catch (_) {}

    openGenericModal(
      'Binance Transfer Confirmation',
      `
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="background:#0F1622;border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div style="min-width:0;">
              <p style="font-size:11px;color:#909FB4;">${target.networkLabel}</p>
              <p class="font-mono-num" style="font-size:12px;font-weight:700;color:#F3BA2F;overflow:hidden;text-overflow:ellipsis;">${target.address}</p>
            </div>
            <button type="button" id="confCopyBtn" style="padding:6px 10px;border-radius:8px;background:#F3BA2F;color:#11161F;font-size:11px;font-weight:800;flex-shrink:0;">Copy</button>
          </div>
          <input type="text" id="confTxInput" placeholder="Paste TxID or Binance Order ID (Optional)" style="width:100%;height:40px;padding:0 12px;border-radius:10px;background:#0F1622;border:1px solid #2C374C;font-size:13px;outline:none;" />
          <button type="button" id="confSubmitBtn" style="width:100%;height:44px;border-radius:10px;background:#0FAF59;color:#fff;font-weight:700;font-size:14px;">I Have Completed Payment</button>
        </div>
      `
    );
    $('confCopyBtn').onclick = () => copyTextWithFeedback(target.address, $('confCopyBtn'), 'Copy');
    $('confSubmitBtn').onclick = () => {
      openGenericModal(
        'Payment Submitted',
        `
          <div style="text-align:center;display:flex;flex-direction:column;gap:12px;">
            <p style="font-size:14px;color:#D5DAE7;line-height:1.5;">Your <strong>${amt} USDT</strong> deposit via <strong style="color:#F3BA2F;">${target.networkLabel}</strong> has been queued for verification.</p>
            <button type="button" id="confDoneBtn" style="width:100%;height:44px;border-radius:10px;background:#0FAF59;color:#fff;font-weight:700;font-size:14px;">Return to Chart</button>
          </div>
        `
      );
      $('confDoneBtn').onclick = () => {
        closeGenericModal();
        closeDepositFlow();
      };
    };
  };
}

function selectDepositMethod(method) {
  if (method.unavailable) {
    openGenericModal(
      `${method.name} Temporary Unavailable`,
      `
        <div style="text-align:center;display:flex;flex-direction:column;gap:12px;">
          <p style="font-size:13px;color:#9BA3B8;line-height:1.5;">
            This local E-Pay channel is temporarily undergoing maintenance. Please use <strong style="color:#fff;">Binance Pay</strong> or <strong style="color:#fff;">USDT (TRC-20 / BEP-20 / ERC-20)</strong> for instant deposit.
          </p>
          <button type="button" id="switchBinanceBtn" style="width:100%;height:44px;border-radius:10px;background:#F3BA2F;color:#11161F;font-weight:700;font-size:14px;">Pay with Binance Pay</button>
        </div>
      `
    );
    $('switchBinanceBtn').onclick = () => {
      closeGenericModal();
      selectDepositMethod(POPULAR_METHODS[0]);
    };
    return;
  }

  state.selectedMethod = method;
  state.depositAmount = Math.max(100, method.minAmount);
  state.appliedPromo = PROMO_CODES[0];
  state.promoInput = PROMO_CODES[0].code;
  state.promoError = null;
  state.promoDropdownOpen = false;
  state.proceedLoading = false;
  state.depositStep = 'details';
  renderDepositStep1Or2();
}

// ---------------- HELP & TOURNAMENTS VIEWS ----------------
function renderHelpView() {
  const el = $('helpScreenView');
  if (state.helpSubMode === 'faq') {
    el.innerHTML = `
      <div class="subview-scroll help-container">
        <div>
          <div class="subview-head">
            <button type="button" id="helpBackBtn" style="color:#2B99FF;font-size:14px;font-weight:600;">&larr; Back to Help</button>
            <button type="button" id="helpCloseBtn" class="icon-close-btn">✕</button>
          </div>
          <h2 style="font-size:20px;font-weight:700;margin-bottom:14px;">FAQ Database</h2>
          ${FAQ_DATABASE.map((f) => `<div class="faq-card"><h3>${f.q}</h3><p>${f.a}</p></div>`).join('')}
        </div>
      </div>
    `;
    $('helpBackBtn').onclick = () => { state.helpSubMode = 'main'; renderHelpView(); };
    $('helpCloseBtn').onclick = () => { state.screen = 'chart'; renderAll(); };
    return;
  }

  if (state.helpSubMode === 'support') {
    el.innerHTML = `
      <div class="subview-scroll help-container">
        <div>
          <div class="subview-head">
            <button type="button" id="helpBackBtn" style="color:#2B99FF;font-size:14px;font-weight:600;">&larr; Back to Help</button>
            <button type="button" id="helpCloseBtn" class="icon-close-btn">✕</button>
          </div>
          <div class="faq-card">
            <h2 style="font-size:18px;font-weight:700;margin-bottom:10px;">Contact Support</h2>
            <textarea id="supportMsgBox" rows="4" class="support-textarea" placeholder="Write your message..."></textarea>
            <button type="button" id="sendSupportBtn" class="proceed-pay-btn" style="margin-top:0;">Send Message</button>
          </div>
        </div>
      </div>
    `;
    $('helpBackBtn').onclick = () => { state.helpSubMode = 'main'; renderHelpView(); };
    $('helpCloseBtn').onclick = () => { state.screen = 'chart'; renderAll(); };
    $('sendSupportBtn').onclick = () => {
      if (!$('supportMsgBox').value.trim()) return;
      openGenericModal('Message Sent', '<p style="font-size:13px;color:#C7D1DF;">Your support message has been submitted. Average response time is under 15 minutes.</p>');
      state.helpSubMode = 'main';
      renderHelpView();
    };
    return;
  }

  el.innerHTML = `
    <div class="subview-scroll help-container">
      <div>
        <div class="subview-head">
          <h1 class="subview-title">Help</h1>
          <button type="button" id="helpCloseBtn" class="icon-close-btn" aria-label="Close help">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <button type="button" class="help-item-btn" id="faqOpenBtn">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="#2188F6"><rect x="4" y="4" width="12" height="12" rx="3.5"/><rect x="20" y="4" width="12" height="12" rx="3.5"/><rect x="4" y="20" width="12" height="12" rx="3.5"/><rect x="20" y="20" width="12" height="12" rx="3.5"/></svg>
          <span class="help-item-title">FAQ</span>
          <span class="help-item-sub">Open the database</span>
        </button>
        <div class="hairline"></div>

        <button type="button" class="help-item-btn" id="tutOpenBtn">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="#2188F6"><path d="M18 6L3 13.5 18 21l12.3-6.15V23h2.7V13.5L18 6z"/><path d="M8.5 18.2v6.3c0 2.8 4.25 5 9.5 5s9.5-2.2 9.5-5v-6.3L18 23l-9.5-4.8z"/></svg>
          <span class="help-item-title">Tutorials</span>
          <span class="help-item-sub">Use the hints</span>
        </button>
        <div class="hairline"></div>
      </div>

      <div class="support-card">
        <div style="width:36px;height:36px;border-radius:9999px;background:#D1223F;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;">?</div>
        <p>Didn't find an answer to your question?</p>
        <button type="button" class="support-link-btn" id="contactSupportBtn">Contact support</button>
      </div>
    </div>
  `;

  $('helpCloseBtn').onclick = () => { state.screen = 'chart'; renderAll(); };
  $('faqOpenBtn').onclick = () => { state.helpSubMode = 'faq'; renderHelpView(); };
  $('tutOpenBtn').onclick = () => { state.helpSubMode = 'faq'; renderHelpView(); };
  $('contactSupportBtn').onclick = () => { state.helpSubMode = 'support'; renderHelpView(); };
}

function renderTournamentsView() {
  const el = $('tournamentsScreenView');
  const activeList = TOURNAMENTS.filter((t) => t.status === 'ACTIVE NOW');
  const completedList = TOURNAMENTS.filter((t) => t.status === 'COMPLETED');
  const list = state.tournTab === 'ACTIVE' ? activeList : completedList;

  el.innerHTML = `
    <div class="subview-scroll tourn-container">
      ${
        state.promoBannerVisible
          ? `<div class="promo-pill-banner">
              <img src="assets/cropped/promo_rocket_transparent.png" class="promo-rocket-img" alt="Bonus" />
              <div class="promo-pill-left">
                <button type="button" class="promo-pill-text" id="tournPromoLink">Get a <strong>50% bonus</strong> on your deposit!</button>
                <span class="promo-pill-badge">50%</span>
              </div>
              <button type="button" id="tournPromoDismiss" style="color:#fff;padding:4px;">✕</button>
            </div>`
          : ''
      }

      <h1 style="font-size:24px;font-weight:700;margin-bottom:16px;">Tournaments</h1>

      <div class="tourn-tabs">
        <button type="button" class="tourn-tab-btn ${state.tournTab === 'ACTIVE' ? 'active' : ''}" id="tournTabActive">
          <span>ACTIVE</span>
          <span class="tourn-tab-count">${activeList.length}</span>
        </button>
        <button type="button" class="tourn-tab-btn ${state.tournTab === 'COMPLETED' ? 'active' : ''}" id="tournTabComp">COMPLETED</button>
      </div>

      <div class="tourn-section-rule">
        <div class="hairline" style="flex:1;"></div>
        <span>${state.tournTab === 'ACTIVE' ? `Available for participation (${activeList.length})` : `Completed tournaments (${completedList.length})`}</span>
        <div class="hairline" style="flex:1;"></div>
      </div>

      <div class="tourn-grid">
        ${list
          .map(
            (t) => `
          <div class="tourn-card">
            ${
              t.id === 'trader-year-2026' && t.bannerImage
                ? `<img src="${t.bannerImage}" class="tourn-banner-full" alt="${t.title}" />`
                : `<div class="tourn-banner-grad">
                    ${t.bannerImage ? `<img src="${t.bannerImage}" alt="${t.title}" />` : ''}
                    <div style="position:relative;z-index:2;display:flex;justify-content:space-between;">
                      <span style="padding:4px 10px;border-radius:4px;background:#1877F2;font-size:11px;font-weight:700;">${t.status}</span>
                    </div>
                    <div style="position:relative;z-index:2;display:flex;justify-content:space-between;align-items:flex-end;">
                      <h3 style="font-size:18px;font-weight:700;">${t.title}</h3>
                      <div style="text-align:right;">
                        <p style="font-size:10px;color:#9BA3B8;font-weight:700;">PRIZE POOL</p>
                        <p class="font-mono-num" style="font-size:18px;font-weight:800;color:#0FAF59;">${t.prizePool}</p>
                      </div>
                    </div>
                  </div>`
            }
            <div class="tourn-card-body">
              <div class="tourn-stats">
                <div><p class="tourn-stat-val font-mono-num">${t.entryFee}</p><p class="tourn-stat-lbl">Entry fee</p></div>
                <div><p class="tourn-stat-val">${t.duration}</p><p class="tourn-stat-lbl">Duration</p></div>
              </div>
              <button type="button" class="tourn-details-btn" data-tourn-id="${t.id}">
                <span>${t.joined ? 'Joined · Details' : 'Details'}</span>
                <span style="width:20px;height:20px;border-radius:9999px;background:#fff;color:#282D3D;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;">i</span>
              </button>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;

  if ($('tournPromoLink')) $('tournPromoLink').onclick = openDepositFlow;
  if ($('tournPromoDismiss')) {
    $('tournPromoDismiss').onclick = () => { state.promoBannerVisible = false; renderTournamentsView(); };
  }
  $('tournTabActive').onclick = () => { state.tournTab = 'ACTIVE'; renderTournamentsView(); };
  $('tournTabComp').onclick = () => { state.tournTab = 'COMPLETED'; renderTournamentsView(); };
  el.querySelectorAll('[data-tourn-id]').forEach((btn) => {
    btn.onclick = () => {
      const t = TOURNAMENTS.find((item) => item.id === btn.dataset.tournId);
      if (!t) return;
      openGenericModal(
        t.title,
        `
          <p style="font-size:13px;color:#B4BAC9;line-height:1.5;margin-bottom:14px;">${t.description}</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:#1F2433;border-radius:8px;padding:12px;text-align:center;margin-bottom:14px;">
            <div><p style="font-size:11px;color:#8C94AA;">Prize Pool</p><p class="font-mono-num" style="font-size:14px;font-weight:700;color:#0FAF59;">${t.prizePool}</p></div>
            <div><p style="font-size:11px;color:#8C94AA;">Entry Fee</p><p class="font-mono-num" style="font-size:14px;font-weight:700;">${t.entryFee}</p></div>
            <div><p style="font-size:11px;color:#8C94AA;">Traders</p><p class="font-mono-num" style="font-size:14px;font-weight:700;">${t.participants.toLocaleString()}</p></div>
          </div>
          ${t.status === 'ACTIVE NOW' ? `<button type="button" id="joinTournBtn" style="width:100%;height:42px;border-radius:8px;background:#0FAF59;color:#fff;font-weight:700;font-size:14px;">${t.joined ? '✓ Registered' : `Join Tournament (${t.entryFee})`}</button>` : ''}
        `
      );
      if ($('joinTournBtn')) {
        $('joinTournBtn').onclick = () => {
          t.joined = true;
          closeGenericModal();
          renderTournamentsView();
        };
      }
    };
  });
}

// ---------------- GENERIC MODAL ----------------
function openGenericModal(title, bodyHtml) {
  $('genericModalTitle').textContent = title;
  $('genericModalBody').innerHTML = bodyHtml;
  $('genericModalBackdrop').classList.remove('hidden');
}

function closeGenericModal() {
  $('genericModalBackdrop').classList.add('hidden');
}

// ---------------- CANVAS CHART RENDERING (60fps) ----------------
function renderChartFrame() {
  const stage = $('chartScreenView');
  const canvas = $('marketCanvas');
  if (!stage || !canvas || state.screen !== 'chart') {
    requestAnimationFrame(renderChartFrame);
    return;
  }

  const width = stage.clientWidth;
  const height = stage.clientHeight;
  if (width > 0 && height > 0 && candles.length > 0) {
    const diffP = currentPrice - animatedPrice;
    animatedPrice += Math.abs(diffP) > 1e-9 ? diffP * 0.24 : diffP;
    const livePrice = animatedPrice;

    const slotW = width / visibleCount;
    if (!isDragging && Math.abs(panVelocity) > 0.001) {
      panFloat += panVelocity;
      panVelocity *= 0.91;
      panFloat = Math.max(-(visibleCount - 1), Math.min(candles.length - 1, panFloat));
    }

    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#1C1F2D';
    ctx.fillRect(0, 0, width, height);

    const bottomAxisHeight = 28;
    const topPad = 36;
    const plotH = height - bottomAxisHeight - topPad;
    const lastCandleSlot = visibleCount * 0.64 + panFloat;

    const minVisIdx = Math.max(0, Math.floor(candles.length - 1 - lastCandleSlot) - 2);
    const maxVisIdx = Math.min(candles.length - 1, Math.ceil(candles.length - 1 + (visibleCount - lastCandleSlot)) + 2);

    let minPrice = Infinity;
    let maxPrice = -Infinity;
    for (let i = minVisIdx; i <= maxVisIdx; i++) {
      const c = candles[i];
      const isLast = i === candles.length - 1;
      const hi = isLast ? Math.max(c.high, livePrice) : c.high;
      const lo = isLast ? Math.min(c.low, livePrice) : c.low;
      if (lo < minPrice) minPrice = lo;
      if (hi > maxPrice) maxPrice = hi;
    }
    if (!Number.isFinite(minPrice)) {
      minPrice = ASSET_PAIR.basePrice * 0.998;
      maxPrice = ASSET_PAIR.basePrice * 1.002;
    }

    const rawRange = maxPrice - minPrice || ASSET_PAIR.basePrice * 0.002;
    const targetYMin = minPrice - rawRange * 0.22;
    const targetYMax = maxPrice + rawRange * 0.22;
    if (yMinSmooth === null) {
      yMinSmooth = targetYMin;
      yMaxSmooth = targetYMax;
    } else {
      yMinSmooth += (targetYMin - yMinSmooth) * 0.16;
      yMaxSmooth += (targetYMax - yMaxSmooth) * 0.16;
    }

    const priceToY = (p) => topPad + plotH - ((p - yMinSmooth) / (yMaxSmooth - yMinSmooth)) * plotH;
    const yToPrice = (y) => yMinSmooth + ((topPad + plotH - y) / plotH) * (yMaxSmooth - yMinSmooth);
    const idxToX = (idx) => (lastCandleSlot - (candles.length - 1 - idx) + 0.5) * slotW;

    // Horizontal Grid Lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
    ctx.lineWidth = 1;
    const gridData = [];
    for (let i = 0; i < 4; i++) {
      const frac = 0.14 + (i / 3) * 0.72;
      const y = Math.round(topPad + plotH * frac) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
      gridData.push({ y, label: yToPrice(y).toFixed(ASSET_PAIR.decimals) });
    }

    // Vertical Grid Lines aligned to candle opening boundaries
    const timeStep = Math.max(4, Math.floor(visibleCount / 4));
    const anchorSlot = Math.floor(-lastCandleSlot / timeStep) * timeStep;
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    for (let rel = anchorSlot - timeStep; rel <= visibleCount - lastCandleSlot + timeStep * 2; rel += timeStep) {
      const candleIdx = candles.length - 1 + rel;
      const openX = Math.round(idxToX(candleIdx) - slotW / 2) + 0.5;
      if (openX < -30 || openX > width + 30) continue;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
      ctx.beginPath();
      ctx.moveTo(openX, 0);
      ctx.lineTo(openX, height - bottomAxisHeight);
      ctx.stroke();

      const lastTime = candles[candles.length - 1].time;
      const labelTime = candleIdx >= 0 && candleIdx < candles.length ? candles[candleIdx].time : lastTime + (candleIdx - (candles.length - 1)) * 60;
      const d = new Date(labelTime * 1000);
      const tStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      ctx.fillStyle = '#9BA3B8';
      ctx.fillText(tStr, openX, height - bottomAxisHeight + 8);
    }

    // Draw Candlesticks + BUY/SELL Signals
    const candleW = Math.max(4, Math.min(18, slotW * 0.68));
    for (let i = minVisIdx; i <= maxVisIdx; i++) {
      const c = candles[i];
      const isLast = i === candles.length - 1;
      const cOpen = c.open;
      const cClose = isLast ? livePrice : c.close;
      const cHigh = isLast ? Math.max(c.high, livePrice) : c.high;
      const cLow = isLast ? Math.min(c.low, livePrice) : c.low;
      const cx = idxToX(i);
      const isUp = cClose >= cOpen;
      const color = isUp ? '#11A154' : '#E95B4D';

      const yHigh = priceToY(cHigh);
      const yLow = priceToY(cLow);
      const yOpen = priceToY(cOpen);
      const yClose = priceToY(cClose);

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, yHigh);
      ctx.lineTo(cx, yLow);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.fillRect(cx - candleW / 2, Math.min(yOpen, yClose), candleW, Math.max(2, Math.abs(yClose - yOpen)));

      if (i >= 2) {
        const p1 = candles[i - 1];
        const p2 = candles[i - 2];
        const isBuySig = isLast ? isUp && livePrice > cOpen : isUp && p1.close < p1.open && p2.close < p2.open;
        const isSellSig = isLast ? !isUp && livePrice < cOpen : !isUp && p1.close > p1.open && p2.close > p2.open;

        if (isBuySig) {
          const by = Math.min(height - bottomAxisHeight - 16, yLow + 15);
          ctx.fillStyle = 'rgba(15, 175, 89, 0.94)';
          ctx.beginPath();
          ctx.roundRect(cx - 17, by - 8, 34, 15, 4);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('▲ BUY', cx, by);
        } else if (isSellSig) {
          const sy = Math.max(topPad + 10, yHigh - 15);
          ctx.fillStyle = 'rgba(233, 91, 77, 0.94)';
          ctx.beginPath();
          ctx.roundRect(cx - 18, sy - 8, 36, 15, 4);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('▼ SELL', cx, sy);
        }
      }
    }

    // Beginning / End of trade vertical dashed lines
    const lastCandle = candles[candles.length - 1];
    const lastX = idxToX(candles.length - 1);
    const beginX = Math.round(lastX - slotW / 2) + 0.5;
    const endX = Math.round(lastX + Math.max(2.5, visibleCount * 0.14) * slotW) + 0.5;
    const secRemain = 59 - new Date().getSeconds();
    const openD = new Date(lastCandle.time * 1000);
    const openStr = `${String(openD.getHours()).padStart(2, '0')}:${String(openD.getMinutes()).padStart(2, '0')}`;
    const closeD = new Date((lastCandle.time + 60) * 1000);
    const closeStr = `${String(closeD.getHours()).padStart(2, '0')}:${String(closeD.getMinutes()).padStart(2, '0')}`;

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    if (beginX > 0 && beginX < width) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.moveTo(beginX, 16);
      ctx.lineTo(beginX, height - bottomAxisHeight);
      ctx.stroke();
    }
    if (endX > 0 && endX < width) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.beginPath();
      ctx.moveTo(endX, 16);
      ctx.lineTo(endX, height - bottomAxisHeight);
      ctx.stroke();
    }
    ctx.restore();

    ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#8C94AA';
    ctx.textBaseline = 'top';
    if (beginX > 110 && beginX < width - 10) {
      ctx.textAlign = 'right';
      ctx.fillText(`Beginning of trade (${openStr})`, beginX - 8, 16);
    }
    if (endX > 10 && endX < width - 90) {
      ctx.textAlign = 'left';
      ctx.fillText(`End of trade (${closeStr})`, endX + 8, 16);
      ctx.fillStyle = '#9BA3B8';
      ctx.fillText(`00:${String(secRemain).padStart(2, '0')}`, endX + 8, 30);
    }

    // Current Price Horizontal Dashed Line
    const curY = Math.max(topPad, Math.min(topPad + plotH, priceToY(livePrice)));
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, curY);
    ctx.lineTo(width, curY);
    ctx.stroke();
    ctx.restore();

    if (lastX >= -10 && lastX <= width + 10) {
      ctx.fillStyle = 'rgba(43, 153, 255, 0.35)';
      ctx.beginPath();
      ctx.arc(lastX, curY, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(lastX, curY, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Floating Right-Side Round Price Numbers over candles
    const rightPillW = width < 500 ? 58 : 66;
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const g of gridData) {
      ctx.strokeStyle = 'rgba(28, 31, 45, 0.85)';
      ctx.lineWidth = 3;
      ctx.strokeText(g.label, width - 8, g.y);
      ctx.fillStyle = '#A8B1C7';
      ctx.fillText(g.label, width - 8, g.y);
    }

    // Countdown & Blue Price Pill
    const timerW = 46;
    const timerX = Math.max(width - rightPillW - timerW - 34, Math.min(width - rightPillW - timerW - 10, endX - timerW / 2));
    ctx.fillStyle = '#32374A';
    ctx.beginPath();
    ctx.roundRect(timerX, curY - 11, timerW, 22, 5);
    ctx.fill();
    ctx.fillStyle = '#D5DAE7';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`00:${String(secRemain).padStart(2, '0')}`, timerX + timerW / 2, curY);

    ctx.fillStyle = '#2B99FF';
    ctx.beginPath();
    ctx.roundRect(width - rightPillW - 4, curY - 12, rightPillW, 24, 12);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillText(livePrice.toFixed(ASSET_PAIR.decimals), width - 4 - rightPillW / 2, curY);

    // Period Low Badge
    const lowBadgeW = 58;
    const lowBadgeX = Math.max(20, (width - rightPillW) * 0.48 - lowBadgeW / 2);
    const lowBadgeY = height - bottomAxisHeight - 28;
    ctx.fillStyle = '#2B3040';
    ctx.beginPath();
    ctx.roundRect(lowBadgeX, lowBadgeY, lowBadgeW, 22, 4);
    ctx.fill();
    ctx.fillStyle = '#9BA3B8';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText(minPrice.toFixed(ASSET_PAIR.decimals), lowBadgeX + lowBadgeW / 2, lowBadgeY + 11);

    // Crosshair
    if (hoverPos && hoverPos.x < width && hoverPos.y < height - bottomAxisHeight) {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(155, 163, 184, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hoverPos.x, 0);
      ctx.lineTo(hoverPos.x, height - bottomAxisHeight);
      ctx.moveTo(0, hoverPos.y);
      ctx.lineTo(width, hoverPos.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  requestAnimationFrame(renderChartFrame);
}

// ---------------- INITIALIZATION & EVENT WIRING ----------------
function init() {
  // Live UTC+6 clock & Expiration clock
  const updateClocks = () => {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const u6 = new Date(utcMs + 6 * 3600000);
    $('chartClockText').textContent = `${String(u6.getHours()).padStart(2, '0')}:${String(u6.getMinutes()).padStart(2, '0')}:${String(u6.getSeconds()).padStart(2, '0')} UTC+6`;

    const exp = new Date(utcMs + 6 * 3600000 + 60000);
    $('expTimeLabel').textContent = `${String(exp.getHours()).padStart(2, '0')}:${String(exp.getMinutes()).padStart(2, '0')}`;

    const hi = Math.max(...candles.slice(-24).map((c) => c.high), currentPrice);
    $('highPriceText').textContent = hi.toFixed(ASSET_PAIR.decimals);
  };
  updateClocks();
  setInterval(updateClocks, 1000);

  // Live Randomized Candle Tick Stream
  setInterval(() => {
    if (Math.random() < 0.08) {
      const r = Math.random();
      volRegime = r < 0.35 ? 0.45 : r < 0.8 ? 1.1 : 2.1;
    }
    const last = candles[candles.length - 1];
    const stepScale = ASSET_PAIR.basePrice * 0.00018 * volRegime;
    const spike = Math.random() < 0.06 ? 2.4 : 1.0;
    const impulse = (Math.random() - 0.5) * stepScale * spike;
    const revert = (ASSET_PAIR.basePrice - last.close) * 0.012;
    momentum = momentum * 0.52 + impulse * 0.78 + revert;
    const nextPrice = Number(Math.max(ASSET_PAIR.basePrice * 0.85, last.close + momentum).toFixed(ASSET_PAIR.decimals));
    currentPrice = nextPrice;

    const nowSec = Math.floor(Date.now() / 1000);
    if (nowSec - last.time >= 60) {
      candles.push({
        time: nowSec,
        open: last.close,
        high: Math.max(last.close, nextPrice),
        low: Math.min(last.close, nextPrice),
        close: nextPrice,
      });
      if (candles.length > 180) candles = candles.slice(-180);
    } else {
      last.high = Math.max(last.high, nextPrice);
      last.low = Math.min(last.low, nextPrice);
      last.close = nextPrice;
    }
  }, 240);

  // Live Step 3 QR Countdown
  setInterval(() => {
    if (state.depositOpen && state.depositStep === 'qr' && state.qrExpiresSec > 0) {
      state.qrExpiresSec -= 1;
      const el = $('qrCountdownEl');
      if (el) {
        const h = Math.floor(state.qrExpiresSec / 3600);
        const m = Math.floor((state.qrExpiresSec % 3600) / 60);
        const s = state.qrExpiresSec % 60;
        el.textContent = `Payment expires in ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }
    }
  }, 1000);

  // 4-second Deposit Gate Modal trigger on load/refresh
  setTimeout(() => {
    state.depositGateVisible = true;
    renderAll();
  }, 4000);

  // Canvas 2-way Drag Panning & Zoom
  const canvas = $('marketCanvas');
  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragLastX = e.clientX;
    panVelocity = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    hoverPos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (isDragging) {
      const dx = e.clientX - dragLastX;
      dragLastX = e.clientX;
      const slotW = Math.max(4, canvas.clientWidth / visibleCount);
      const delta = dx / slotW;
      panVelocity = delta;
      panFloat = Math.max(-(visibleCount - 1), Math.min(candles.length - 1, panFloat + delta));
    }
  });
  canvas.addEventListener('pointerup', () => { isDragging = false; });
  canvas.addEventListener('pointercancel', () => { isDragging = false; });
  canvas.addEventListener('pointerleave', () => { isDragging = false; hoverPos = null; });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      const slotW = Math.max(4, canvas.clientWidth / visibleCount);
      panFloat = Math.max(-(visibleCount - 1), Math.min(candles.length - 1, panFloat - e.deltaX / slotW));
    } else {
      visibleCount = Math.max(14, Math.min(85, visibleCount + (e.deltaY > 0 ? 4 : -4)));
    }
  }, { passive: false });

  // Resize responsive visibleCount
  window.addEventListener('resize', () => {
    visibleCount = window.innerWidth >= 960 ? 56 : window.innerWidth >= 640 ? 40 : 26;
  });

  // Strict 3-Button Routing Rules
  $('topBellBtn').onclick = () => { state.notificationsOpen = true; renderAll(); };
  $('notifCloseBtn').onclick = () => { state.notificationsOpen = false; renderAll(); };
  $('notifMarkReadBtn').onclick = () => {
    state.notifUnread = 0;
    $('notifUnreadDot')?.classList.add('hidden');
    renderAll();
  };
  $('notifJoinLink').onclick = () => {
    state.notificationsOpen = false;
    state.screen = 'tournaments';
    renderAll();
  };

  $('rail-help').onclick = () => { state.screen = 'help'; renderAll(); };
  $('mob-help').onclick = () => { state.screen = 'help'; renderAll(); };
  $('rail-tournaments').onclick = () => { state.screen = 'tournaments'; renderAll(); };
  $('mob-tournaments').onclick = () => { state.screen = 'tournaments'; renderAll(); };
  $('miniTournamentBtn').onclick = () => { state.screen = 'tournaments'; renderAll(); };
  $('miniTournamentToggle').onclick = () => {
    state.promoCollapsed = !state.promoCollapsed;
    $('miniTournamentBtn').classList.toggle('hidden', state.promoCollapsed);
    $('miniTournamentToggle').classList.toggle('collapsed', state.promoCollapsed);
  };

  $('rail-chart').onclick = () => (state.screen === 'chart' ? openDepositFlow() : ((state.screen = 'chart'), renderAll()));
  $('mob-chart').onclick = () => (state.screen === 'chart' ? openDepositFlow() : ((state.screen = 'chart'), renderAll()));
  $('topBrandBtn').onclick = () => (state.screen === 'chart' ? openDepositFlow() : ((state.screen = 'chart'), renderAll()));

  // All other buttons route directly to Deposit Page
  [
    'topBalanceBtn',
    'topDepositBtn',
    'gateDepositBtn',
    'rail-profile',
    'rail-more',
    'mob-profile',
    'mob-more',
    'chartDotsBtn',
    'chartBriefcaseBtn',
    'chartInfoBtn',
  ].forEach((id) => {
    const el = $(id);
    if (el) el.onclick = openDepositFlow;
  });

  document.querySelectorAll('[data-deposit-trigger]').forEach((el) => {
    el.addEventListener('click', openDepositFlow);
  });

  $('genericModalCloseBtn').onclick = closeGenericModal;
  $('genericModalBackdrop').onclick = (e) => {
    if (e.target === $('genericModalBackdrop')) closeGenericModal();
  };

  renderAll();
  requestAnimationFrame(renderChartFrame);
}

init();

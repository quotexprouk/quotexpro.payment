import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bell,
  ChevronDown,
  CreditCard,
  X,
} from 'lucide-react';
import {
  AccountType,
  AppScreen,
  AssetPair,
  Candle,
  ChartType,
  LanguageCode,
  NotificationItem,
  TimeframeOption,
  TournamentItem,
  Trade,
} from './types';
import {
  ASSET_PAIRS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TOURNAMENTS,
  generateInitialCandles,
} from './data/mockMarket';
import { LoginView } from './components/LoginView';
import { CandlestickChart } from './components/CandlestickChart';
import { TradePanel } from './components/TradePanel';
import {
  HelpView,
  MoreView,
  NotificationsOverlay,
  ProfileView,
  TournamentsView,
} from './components/SubViews';
import {
  BrandLogo,
  NavChartIcon,
  NavHelpIcon,
  NavMoreDotsIcon,
  NavProfileIcon,
  NavTrophyIcon,
} from './components/Icons';
import { DepositView } from './components/DepositView';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userEmail, setUserEmail] = useState('trader@market-qx.info');
  const [language, setLanguage] = useState<LanguageCode>('EN');

  const [screen, setScreen] = useState<AppScreen>('chart');
  const [accountType, setAccountType] = useState<AccountType>('LIVE');
  const [liveBalance, setLiveBalance] = useState<number>(0);
  const [demoBalance, setDemoBalance] = useState<number>(10000);

  const [selectedPair, setSelectedPair] = useState<AssetPair>(ASSET_PAIRS[0]);
  const [chartType, setChartType] = useState<ChartType>('candles');
  const [timeframe, setTimeframe] = useState<TimeframeOption>('1m');
  const [candles, setCandles] = useState<Candle[]>(() =>
    generateInitialCandles(ASSET_PAIRS[0], 120, 60)
  );
  const [currentPrice, setCurrentPrice] = useState<number>(ASSET_PAIRS[0].basePrice);

  const [investment, setInvestment] = useState<number>(100);
  const [durationSec, setDurationSec] = useState<number>(60);
  const [pendingEnabled, setPendingEnabled] = useState<boolean>(false);
  const [pendingTriggerPrice, setPendingTriggerPrice] = useState<string>('');

  const [trades, setTrades] = useState<Trade[]>([]);
  const [tradesModalOpen, setTradesModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [tournaments, setTournaments] = useState<TournamentItem[]>(INITIAL_TOURNAMENTS);

  // Deposit Activation Gate Modal (appears 4s after opening chart, persists until browser refresh)
  const [depositGateVisible, setDepositGateVisible] = useState(false);
  const [depositPageOpen, setDepositPageOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'green' | 'red' | 'blue' } | null>(null);

  const showToast = useCallback((msg: string, tone: 'green' | 'red' | 'blue' = 'blue') => {
    setToast({ msg, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 3200);
  }, []);

  const openDepositPage = useCallback(() => {
    setDepositGateVisible(true);
    setDepositPageOpen(true);
  }, []);

  // Show Deposit Gate Modal after 4 seconds on load/refresh
  useEffect(() => {
    if (!isAuthenticated) return;
    const timer = setTimeout(() => {
      setDepositGateVisible(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, [isAuthenticated]);

  // Regenerate candle series on pair or timeframe change
  useEffect(() => {
    const tfSec =
      timeframe === '5s' ? 5 : timeframe === '15s' ? 15 : timeframe === '1m' ? 60 : 300;
    const fresh = generateInitialCandles(selectedPair, 120, tfSec);
    setCandles(fresh);
    setCurrentPrice(fresh[fresh.length - 1].close);
    setPendingTriggerPrice(fresh[fresh.length - 1].close.toFixed(selectedPair.decimals));
  }, [selectedPair, timeframe]);

  // Smooth realistic randomized micro-tick stream (small, medium & big candle impulses)
  useEffect(() => {
    if (!isAuthenticated) return;
    const tfSec =
      timeframe === '5s' ? 5 : timeframe === '15s' ? 15 : timeframe === '1m' ? 60 : 300;
    let momentum = 0;
    let volatilityRegime = 1;

    const timer = setInterval(() => {
      // Randomly shift candle volatility regime for small, medium, and big candle moves
      if (Math.random() < 0.08) {
        const r = Math.random();
        volatilityRegime = r < 0.35 ? 0.45 : r < 0.8 ? 1.1 : 2.1;
      }

      setCandles((prev) => {
        if (prev.length === 0) return prev;
        const last = prev[prev.length - 1];
        const stepScale = selectedPair.basePrice * 0.00018 * volatilityRegime;
        const spike = Math.random() < 0.06 ? 2.4 : 1.0;
        const impulse = (Math.random() - 0.5) * stepScale * spike;
        const revert = (selectedPair.basePrice - last.close) * 0.012;
        momentum = momentum * 0.52 + impulse * 0.78 + revert;
        const nextPrice = Number(
          Math.max(selectedPair.basePrice * 0.85, last.close + momentum).toFixed(
            selectedPair.decimals
          )
        );
        setCurrentPrice(nextPrice);

        const nowSec = Math.floor(Date.now() / 1000);
        if (nowSec - last.time >= tfSec) {
          const newCandle: Candle = {
            time: nowSec,
            open: last.close,
            high: Math.max(last.close, nextPrice),
            low: Math.min(last.close, nextPrice),
            close: nextPrice,
          };
          return [...prev.slice(-180), newCandle];
        } else {
          const updated: Candle = {
            ...last,
            high: Math.max(last.high, nextPrice),
            low: Math.min(last.low, nextPrice),
            close: nextPrice,
          };
          return [...prev.slice(0, -1), updated];
        }
      });
    }, 240);

    return () => clearInterval(timer);
  }, [isAuthenticated, selectedPair, timeframe]);

  // Trade settlement engine
  useEffect(() => {
    if (!isAuthenticated) return;
    const id = setInterval(() => {
      const now = Date.now();
      setTrades((prev) => {
        let changed = false;
        const next = prev.map((tr) => {
          if (tr.status !== 'active' || now < tr.expiresAt) return tr;
          changed = true;
          const won =
            tr.direction === 'buy'
              ? currentPrice > tr.entryPrice
              : currentPrice < tr.entryPrice;
          const profit = won ? tr.amount * (tr.payoutPct / 100) : -tr.amount;
          const payoutReturn = won ? tr.amount + profit : 0;

          if (payoutReturn > 0) {
            if (tr.accountType === 'LIVE') setLiveBalance((b) => b + payoutReturn);
            else setDemoBalance((b) => b + payoutReturn);
            showToast(`Trade Won! +$${payoutReturn.toFixed(2)} on ${tr.symbol}`, 'green');
          } else {
            showToast(`Trade Closed -$${tr.amount.toFixed(2)} on ${tr.symbol}`, 'red');
          }

          return {
            ...tr,
            status: won ? ('won' as const) : ('lost' as const),
            closePrice: currentPrice,
            profit,
          };
        });
        return changed ? next : prev;
      });
    }, 500);
    return () => clearInterval(id);
  }, [isAuthenticated, currentPrice, showToast]);

  const activeBalance = accountType === 'LIVE' ? liveBalance : demoBalance;

  const handlePlaceTrade = (direction: 'buy' | 'sell') => {
    if (activeBalance < investment) {
      openDepositPage();
      return;
    }

    if (accountType === 'LIVE') setLiveBalance((b) => b - investment);
    else setDemoBalance((b) => b - investment);

    const newTrade: Trade = {
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      pairId: selectedPair.id,
      symbol: selectedPair.symbol,
      direction,
      amount: investment,
      payoutPct: selectedPair.payout,
      entryPrice: currentPrice,
      openedAt: Date.now(),
      expiresAt: Date.now() + durationSec * 1000,
      accountType,
      status: 'active',
      profit: 0,
      isPending: pendingEnabled,
      triggerPrice: pendingEnabled ? parseFloat(pendingTriggerPrice) || currentPrice : undefined,
    };

    setTrades((prev) => [newTrade, ...prev]);
  };

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const activeTournamentsCount = useMemo(
    () => tournaments.filter((t) => t.status === 'ACTIVE NOW').length,
    [tournaments]
  );

  if (!isAuthenticated) {
    return (
      <LoginView
        language={language}
        onChangeLanguage={setLanguage}
        onLoginSuccess={(email, initialAccount) => {
          setUserEmail(email);
          setAccountType(initialAccount);
          setScreen('chart');
          setIsAuthenticated(true);
        }}
      />
    );
  }

  // Dedicated Clean Deposit Page matching uploaded screenshots + Personal Binance UID/QR
  if (depositPageOpen) {
    return (
      <DepositView
        onClose={() => {
          setDepositPageOpen(false);
          setScreen('chart');
        }}
      />
    );
  }

  // Apply subtle 1% blur ONLY to the main Chart Trading Page (next pages: Help, Tournaments, Notifications, Deposit remain clean)
  const isChartMainBlurred = screen === 'chart' && !notificationsOpen && !depositPageOpen;

  return (
    <div className="relative h-dvh w-full bg-[#1B1F2D] text-white overflow-hidden">
      {/* Main App Shell (1% blur when on Chart screen) */}
      <div
        className={`h-full w-full flex flex-col overflow-hidden transition-[filter] duration-200 ${
          isChartMainBlurred ? 'blur-[1px]' : ''
        }`}
      >
        {/* Top Bar */}
        <header className="h-14 shrink-0 bg-[#1B1F2D] border-b border-white/[0.06] px-3 sm:px-5 flex items-center justify-between gap-2 z-30">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* Quotex Pro Logo & Name (shown on Windows, Laptop & Tablet; hidden on Mobile top-left for clean fit) */}
            <button
              type="button"
              onClick={() => (screen === 'chart' ? openDepositPage() : setScreen('chart'))}
              className="hidden md:flex items-center gap-2 mr-1 shrink-0 cursor-pointer"
            >
              <BrandLogo className="w-7 h-7" />
              <span className="text-sm font-extrabold tracking-tight text-white whitespace-nowrap">
                QUOTEX <span className="text-[#2B99FF]">PRO</span>
              </span>
            </button>

            {/* Always Masked Balance Pill (******* *******) -> Routes to Deposit Page */}
            <button
              type="button"
              onClick={openDepositPage}
              className="h-9 px-3 rounded-md bg-[#2B3040] hover:bg-[#343A4D] flex items-center gap-2 transition-colors cursor-pointer shrink-0"
              aria-label="Account balance masked"
            >
              <span className="text-[13px] font-bold tracking-[0.14em] text-[#9BA3B8] font-mono-num">
                *******
              </span>
              <span className="text-[13px] font-bold tracking-[0.14em] text-[#9BA3B8] font-mono-num">
                *******
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#9BA3B8]" />
            </button>

            {/* Allowed Button #1: Top Notification Bell */}
            <button
              type="button"
              onClick={() => setNotificationsOpen(true)}
              className="relative h-9 w-9 rounded-md bg-[#2B3040] hover:bg-[#343A4D] flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#E95B4D] text-[10px] font-bold text-white flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Right Deposit Button -> Opens Deposit Page */}
          <button
            type="button"
            onClick={openDepositPage}
            className="h-9 px-4 sm:px-5 rounded-md bg-[#0FAF59] hover:bg-[#13BF63] text-white text-sm font-bold transition-colors shadow-[0_4px_14px_rgba(15,175,89,0.28)] cursor-pointer shrink-0"
          >
            Deposit
          </button>
        </header>

        {/* Main Responsive Workspace (Desktop Left Rail + Content) */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          {/* Desktop & Tablet Left Vertical Sidebar Rail */}
          <aside className="hidden md:flex w-[64px] shrink-0 bg-[#181C29] border-r border-white/[0.06] flex-col items-center py-4 gap-5 z-20">
            <button
              type="button"
              onClick={() => (screen === 'chart' ? openDepositPage() : setScreen('chart'))}
              title="Trade"
              className={`relative w-11 h-11 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                screen === 'chart' ? 'bg-[#2B3040]' : 'hover:bg-[#232837]'
              }`}
            >
              <NavChartIcon active={screen === 'chart'} />
            </button>

            {/* Allowed Button #2: Contact Support / Help */}
            <button
              type="button"
              onClick={() => setScreen('help')}
              title="Contact Support / Help"
              className={`relative w-11 h-11 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                screen === 'help' ? 'bg-[#2B3040]' : 'hover:bg-[#232837]'
              }`}
            >
              <NavHelpIcon active={screen === 'help'} />
            </button>

            <button
              type="button"
              onClick={openDepositPage}
              title="Account"
              className="relative w-11 h-11 rounded-xl flex items-center justify-center hover:bg-[#232837] transition-colors cursor-pointer"
            >
              <NavProfileIcon active={false} />
            </button>

            {/* Allowed Button #3: Tournaments */}
            <button
              type="button"
              onClick={() => setScreen('tournaments')}
              title="Tournaments"
              className={`relative w-11 h-11 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                screen === 'tournaments' ? 'bg-[#2B3040]' : 'hover:bg-[#232837]'
              }`}
            >
              <NavTrophyIcon active={screen === 'tournaments'} />
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2B99FF] text-[10px] font-bold text-white flex items-center justify-center">
                {activeTournamentsCount}
              </span>
            </button>

            <button
              type="button"
              onClick={openDepositPage}
              title="More"
              className="relative w-11 h-11 rounded-xl flex items-center justify-center hover:bg-[#232837] transition-colors cursor-pointer"
            >
              <NavMoreDotsIcon active={false} />
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2B99FF] text-[10px] font-bold text-white flex items-center justify-center">
                4
              </span>
            </button>
          </aside>

          {/* Active Screen Viewport */}
          <main className="flex-1 flex flex-col lg:flex-row min-h-0 min-w-0 overflow-hidden">
            {screen === 'chart' && (
              <>
                <CandlestickChart
                  pair={selectedPair}
                  candles={candles}
                  currentPrice={currentPrice}
                  activeTrades={trades}
                  chartType={chartType}
                  timeframe={timeframe}
                  onChangeChartType={setChartType}
                  onChangeTimeframe={setTimeframe}
                  onOpenTradesModal={() => setTradesModalOpen(true)}
                  onOpenTournaments={() => setScreen('tournaments')}
                  onRequireDeposit={openDepositPage}
                />
                <TradePanel
                  selectedPair={selectedPair}
                  onSelectPair={setSelectedPair}
                  investment={investment}
                  onChangeInvestment={setInvestment}
                  durationSec={durationSec}
                  onChangeDurationSec={setDurationSec}
                  pendingEnabled={pendingEnabled}
                  onTogglePending={() => setPendingEnabled(!pendingEnabled)}
                  pendingTriggerPrice={pendingTriggerPrice}
                  onChangePendingPrice={setPendingTriggerPrice}
                  onPlaceTrade={handlePlaceTrade}
                  currentPrice={currentPrice}
                  onRequireDeposit={openDepositPage}
                />
              </>
            )}

            {screen === 'help' && <HelpView onClose={() => setScreen('chart')} />}

            {screen === 'profile' && (
              <ProfileView
                email={userEmail}
                liveBalance={liveBalance}
                demoBalance={demoBalance}
                accountType={accountType}
                onSwitchAccount={setAccountType}
                onRefillDemo={() => {
                  setDemoBalance(10000);
                  showToast('Demo account refilled to $10,000.00', 'blue');
                }}
                onOpenDeposit={openDepositPage}
                onLogout={() => setIsAuthenticated(false)}
              />
            )}

            {screen === 'tournaments' && (
              <TournamentsView
                tournaments={tournaments}
                onJoinTournament={(id) => {
                  setTournaments((prev) =>
                    prev.map((t) =>
                      t.id === id ? { ...t, joined: true, participants: t.participants + 1 } : t
                    )
                  );
                  showToast('Successfully joined tournament!', 'green');
                }}
                onOpenDeposit={openDepositPage}
              />
            )}

            {screen === 'more' && (
              <MoreView
                trades={trades}
                onClose={() => setScreen('chart')}
                onLogout={() => setIsAuthenticated(false)}
                onOpenDeposit={openDepositPage}
                onNavigateChart={() => setScreen('chart')}
              />
            )}
          </main>
        </div>

        {/* Mobile 5-Icon Bottom Navigation Bar */}
        <nav className="md:hidden h-14 shrink-0 bg-[#1B1F2D] border-t border-white/[0.06] grid grid-cols-5 items-center z-30">
          <button
            type="button"
            onClick={() => (screen === 'chart' ? openDepositPage() : setScreen('chart'))}
            className="h-full flex items-center justify-center cursor-pointer"
            aria-label="Chart"
          >
            <NavChartIcon active={screen === 'chart'} />
          </button>

          {/* Allowed Button #2: Contact Support / Help */}
          <button
            type="button"
            onClick={() => setScreen('help')}
            className="h-full flex items-center justify-center cursor-pointer"
            aria-label="Contact support"
          >
            <NavHelpIcon active={screen === 'help'} />
          </button>

          <button
            type="button"
            onClick={openDepositPage}
            className="h-full flex items-center justify-center cursor-pointer"
            aria-label="Profile"
          >
            <NavProfileIcon active={false} />
          </button>

          {/* Allowed Button #3: Tournaments */}
          <button
            type="button"
            onClick={() => setScreen('tournaments')}
            className="relative h-full flex items-center justify-center cursor-pointer"
            aria-label="Tournaments"
          >
            <div className="relative">
              <NavTrophyIcon active={screen === 'tournaments'} />
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2B99FF] text-[10px] font-bold text-white flex items-center justify-center">
                {activeTournamentsCount}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={openDepositPage}
            className="relative h-full flex items-center justify-center cursor-pointer"
            aria-label="More"
          >
            <div className="relative">
              <NavMoreDotsIcon active={false} />
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2B99FF] text-[10px] font-bold text-white flex items-center justify-center">
                4
              </span>
            </div>
          </button>
        </nav>
      </div>

      {/* Stylish Quotex Pro Deposit Gate Modal over the Chart Section (CRISP, NO BLUR) */}
      {depositGateVisible && screen === 'chart' && !notificationsOpen && !depositPageOpen && (
        <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center p-4">
          <div className="pointer-events-auto w-full max-w-[360px] rounded-2xl bg-gradient-to-b from-[#262D40]/95 to-[#1B2030]/98 border border-[#2B99FF]/35 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-md text-center animate-in fade-in zoom-in-95 duration-200">
            {/* Top Quotex Pro Logo & Brand Header */}
            <div className="flex flex-col items-center justify-center mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2B99FF]/20 to-[#0FAF59]/15 border border-white/10 flex items-center justify-center shadow-inner mb-2.5">
                <BrandLogo className="w-9 h-9" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold tracking-wide text-white">
                  QUOTEX
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[#2B99FF] text-[10px] font-extrabold tracking-wider text-white">
                  PRO
                </span>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent mb-4" />

            <p className="text-[15px] sm:text-[16px] font-bold text-white leading-snug mb-5">
              Please deposit now for active your quotex pro account
            </p>

            <button
              type="button"
              onClick={openDepositPage}
              className="w-full h-12 rounded-xl bg-gradient-to-r from-[#0FAF59] to-[#15C968] hover:brightness-110 active:scale-[0.99] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(15,175,89,0.4)] transition-all cursor-pointer"
            >
              <CreditCard className="w-4 h-4" />
              <span>Deposit</span>
            </button>
          </div>
        </div>
      )}

      {/* Notifications Drawer Overlay (IMG_0169 - Clean, No Blur) */}
      {notificationsOpen && (
        <NotificationsOverlay
          notifications={notifications}
          onClose={() => setNotificationsOpen(false)}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
          }
          onNavigate={(target) => setScreen(target)}
        />
      )}

      {/* Active & Recent Trades Modal */}
      {tradesModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center sm:p-4">
          <div className="w-full sm:max-w-md bg-[#2B3040] rounded-t-2xl sm:rounded-xl border border-[#3E455B] max-h-[80dvh] flex flex-col overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[#3A4054] flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Trades ({trades.length})</h3>
              <button
                type="button"
                onClick={() => setTradesModalOpen(false)}
                className="text-[#8C94AA] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {trades.length === 0 ? (
                <p className="text-center text-sm text-[#8C94AA] py-8">
                  No open or recent trades yet.
                </p>
              ) : (
                trades.map((tr) => (
                  <div
                    key={tr.id}
                    className="bg-[#1F2433] rounded-lg p-3 flex items-center justify-between border border-white/[0.04]"
                  >
                    <div>
                      <p className="text-sm font-bold text-white">
                        {tr.symbol}{' '}
                        <span
                          className={
                            tr.direction === 'buy' ? 'text-[#0FAF59]' : 'text-[#E95B4D]'
                          }
                        >
                          {tr.direction.toUpperCase()}
                        </span>
                      </p>
                      <p className="text-xs text-[#8C94AA] font-mono-num">
                        Entry {tr.entryPrice.toFixed(selectedPair.decimals)} · {tr.accountType}
                      </p>
                    </div>
                    <div className="text-right font-mono-num">
                      <p className="text-sm font-bold text-white">${tr.amount}</p>
                      <p
                        className={`text-xs font-bold ${
                          tr.status === 'active'
                            ? 'text-[#2B99FF]'
                            : tr.status === 'won'
                            ? 'text-[#0FAF59]'
                            : 'text-[#E95B4D]'
                        }`}
                      >
                        {tr.status === 'active'
                          ? 'RUNNING'
                          : tr.profit >= 0
                          ? `+$${tr.profit.toFixed(2)}`
                          : `-$${Math.abs(tr.profit).toFixed(2)}`}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Feedback Toast */}
      {toast && (
        <div
          className={`fixed top-16 right-4 z-50 px-4 py-2.5 rounded-lg shadow-xl text-xs sm:text-sm font-bold text-white border ${
            toast.tone === 'green'
              ? 'bg-[#0FAF59] border-[#2AD176]'
              : toast.tone === 'red'
              ? 'bg-[#DB4635] border-[#F47061]'
              : 'bg-[#2B99FF] border-[#5BB3FF]'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Info,
  LogOut,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  Wallet,
  X,
} from 'lucide-react';
import {
  AccountType,
  AppScreen,
  NotificationItem,
  SignalItem,
  TournamentItem,
  Trade,
} from '../types';
import { FAQ_DATABASE, INITIAL_SIGNALS } from '../data/mockMarket';
import {
  AnalyticsDonutIcon,
  AndroidIcon,
  HelpGradCapIcon,
  HelpGridIcon,
  JoinUsChatIcon,
  MarketCoinsIcon,
  SignalsRadarIcon,
  SupportQuestionBubbleIcon,
} from './Icons';

/* ---------------- NOTIFICATIONS DRAWER / VIEW (IMG_0169) ---------------- */
export const NotificationsOverlay: React.FC<{
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onNavigate: (screen: AppScreen) => void;
}> = ({ notifications, onClose, onMarkAllRead, onNavigate }) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#1B1F2D] md:bg-black/60 md:flex md:justify-end">
      <div className="w-full h-full md:w-[440px] bg-[#1B1F2D] md:border-l md:border-[#343B50] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 py-4 flex items-center justify-between border-b border-white/[0.06]">
          <h2 className="text-[18px] font-bold text-white">Notifications</h2>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-[12px] font-bold tracking-wide text-[#2B99FF] hover:text-[#60B2FF] uppercase cursor-pointer"
            >
              MARK ALL AS READ
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-[#8C94AA] hover:text-white p-1 cursor-pointer"
              aria-label="Close notifications"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="flex-1 overflow-y-auto px-4 py-5">
          {notifications.map((n) => (
            <div key={n.id} className="relative flex gap-3.5">
              {/* Timeline column */}
              <div className="flex flex-col items-center shrink-0">
                <div className="w-10 h-10 rounded-full bg-[#242A3B] border border-[#343B52] flex items-center justify-center text-[#F59E0B] z-10">
                  <AlertTriangle className="w-4 h-4 fill-[#F59E0B] text-[#1B1F2D]" />
                </div>
                <div className="w-px h-10 bg-[#32384D]" />
                <div className="w-10 h-10 rounded-full bg-[#242A3B] border border-[#343B52] flex items-center justify-center text-[#2B99FF] z-10">
                  <Sparkles className="w-4 h-4 fill-[#2B99FF] text-[#2B99FF]" />
                </div>
                <div className="w-px flex-1 min-h-[180px] bg-[#2D3347]" />
              </div>

              {/* Body column */}
              <div className="flex-1 pb-8 min-w-0">
                <div className="flex items-center justify-between mb-6 pt-2">
                  <span className="text-sm text-[#8C94AA]">{n.timeAgo}</span>
                  {n.unread && <span className="w-2.5 h-2.5 rounded-full bg-[#E95B4D]" />}
                </div>

                {n.bannerImage && (
                  <div className="rounded-xl overflow-hidden mb-3.5 border border-white/10 shadow-lg bg-[#0E1B3A]">
                    <img
                      src={n.bannerImage}
                      alt={n.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </div>
                )}

                <h3 className="text-[16px] font-bold text-white mb-2 flex items-center gap-1.5">
                  <span>🏆</span>
                  <span>{n.title}</span>
                </h3>
                <p className="text-[15px] text-[#D5DAE7] leading-relaxed mb-3">
                  There&apos;s still time to join and compete for a share of the{' '}
                  <span className="font-bold text-white">$300,000 prize pool.</span>
                </p>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (n.actionScreen) onNavigate(n.actionScreen);
                  }}
                  className="text-left text-[15px] leading-snug cursor-pointer group"
                >
                  <span className="mr-1">🔗</span>
                  <span className="text-[#2B99FF] group-hover:underline font-medium">
                    Join Trader of the Year
                  </span>{' '}
                  <span className="text-[#D5DAE7]">— tournament ends January 2.</span>
                </button>

                <p className="text-xs text-[#6E7790] font-mono-num mt-2">{n.timestamp}</p>
              </div>
            </div>
          ))}

          <p className="text-center text-sm text-[#8C94AA] pt-4 pb-8">
            No more notifications
          </p>
        </div>
      </div>
    </div>
  );
};

/* ---------------- TOURNAMENTS VIEW (IMG_0173) ---------------- */
export const TournamentsView: React.FC<{
  tournaments: TournamentItem[];
  onJoinTournament: (id: string) => void;
  onOpenDeposit: () => void;
}> = ({ tournaments, onJoinTournament, onOpenDeposit }) => {
  const [tab, setTab] = useState<'ACTIVE' | 'COMPLETED'>('ACTIVE');
  const [promoVisible, setPromoVisible] = useState(true);
  const [selectedTournament, setSelectedTournament] = useState<TournamentItem | null>(null);

  const activeList = tournaments.filter((t) => t.status === 'ACTIVE NOW');
  const completedList = tournaments.filter((t) => t.status === 'COMPLETED');
  const list = tab === 'ACTIVE' ? activeList : completedList;

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-3.5 max-w-[1280px] w-full mx-auto">
      {/* Green Rocket Promo Banner matching IMG_0173 */}
      {promoVisible && (
        <div className="relative mb-5 rounded-full bg-gradient-to-r from-[#118E4B] to-[#1AA85B] pl-12 pr-3 sm:pr-5 py-2 flex items-center justify-between gap-2 shadow-md">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/assets/cropped/promo_rocket_transparent.png"
              alt="Deposit bonus rocket"
              referrerPolicy="no-referrer"
              className="w-9 h-10 object-contain shrink-0 absolute left-2 -top-1 pointer-events-none"
            />
            <button
              type="button"
              onClick={onOpenDeposit}
              className="text-left text-xs sm:text-sm text-white truncate cursor-pointer hover:underline"
            >
              Get a <span className="font-bold">50% bonus</span> on your deposit!
            </button>
            <span className="px-2 py-0.5 rounded-full bg-[#1C4D34]/80 text-white text-xs font-bold shrink-0">
              50%
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPromoVisible(false)}
            className="text-white/80 hover:text-white p-1 shrink-0 cursor-pointer"
            aria-label="Dismiss promo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <h1 className="text-[22px] sm:text-[26px] font-bold text-white mb-4">Tournaments</h1>

      {/* Tabs ACTIVE (5) | COMPLETED */}
      <div className="grid grid-cols-2 max-w-md border-b border-[#2F3548] mb-5">
        <button
          type="button"
          onClick={() => setTab('ACTIVE')}
          className={`pb-3 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase relative cursor-pointer ${
            tab === 'ACTIVE' ? 'text-white' : 'text-[#8C94AA] hover:text-white'
          }`}
        >
          <span>ACTIVE</span>
          <span className="w-5 h-5 rounded-full bg-[#2B99FF] text-white text-[11px] font-bold flex items-center justify-center">
            {activeList.length}
          </span>
          {tab === 'ACTIVE' && (
            <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#2B99FF] rounded-t" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setTab('COMPLETED')}
          className={`pb-3 flex items-center justify-center text-xs sm:text-sm font-bold tracking-wider uppercase relative cursor-pointer ${
            tab === 'COMPLETED' ? 'text-white' : 'text-[#8C94AA] hover:text-white'
          }`}
        >
          <span>COMPLETED</span>
          {tab === 'COMPLETED' && (
            <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#2B99FF] rounded-t" />
          )}
        </button>
      </div>

      {/* Section Header with side hairline rules */}
      <div className="flex items-center gap-4 mb-5">
        <div className="h-px flex-1 bg-[#2F3548]" />
        <span className="text-sm sm:text-base font-bold text-white whitespace-nowrap">
          {tab === 'ACTIVE'
            ? `Available for participation (${activeList.length})`
            : `Completed tournaments (${completedList.length})`}
        </span>
        <div className="h-px flex-1 bg-[#2F3548]" />
      </div>

      {/* Tournament Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-6">
        {list.map((t) => (
          <div
            key={t.id}
            className="bg-[#282D3D] rounded-xl overflow-hidden border border-white/[0.05] flex flex-col shadow-lg"
          >
            {t.id === 'trader-year-2026' && t.bannerImage ? (
              <div className="relative w-full bg-[#09183A]">
                <img
                  src={t.bannerImage}
                  alt={t.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-cover"
                />
              </div>
            ) : (
              <div
                className={`relative h-40 p-4 flex flex-col justify-between bg-gradient-to-br ${
                  t.gradientClass || 'from-[#0D1E5A] to-[#132F85]'
                }`}
              >
                {t.bannerImage && (
                  <img
                    src={t.bannerImage}
                    alt={t.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-85"
                  />
                )}
                <div className="relative z-10 flex items-start justify-between">
                  <span className="px-2.5 py-1 rounded bg-[#1877F2] text-white text-[11px] font-bold uppercase tracking-wide">
                    {t.status}
                  </span>
                  {t.joined && (
                    <span className="px-2.5 py-1 rounded bg-[#0FAF59] text-white text-[11px] font-bold">
                      JOINED
                    </span>
                  )}
                </div>
                <div className="relative z-10 flex items-end justify-between gap-2">
                  <h3 className="text-lg font-bold text-white drop-shadow">{t.title}</h3>
                  <div className="text-right shrink-0">
                    <p className="text-[10px] font-bold text-[#9BA3B8] uppercase">PRIZE POOL</p>
                    <p className="text-lg font-extrabold text-[#0FAF59] font-mono-num">
                      {t.prizePool}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="p-4 flex-1 flex flex-col justify-between gap-4">
              <div className="grid grid-cols-2 divide-x divide-[#3A4054] text-center">
                <div className="px-2">
                  <p className="text-[17px] font-bold text-white font-mono-num">{t.entryFee}</p>
                  <p className="text-xs text-[#8C94AA] mt-0.5">Entry fee</p>
                </div>
                <div className="px-2">
                  <p className="text-[17px] font-bold text-white">{t.duration}</p>
                  <p className="text-xs text-[#8C94AA] mt-0.5">Duration</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTournament(t)}
                className="w-full h-11 rounded-lg bg-[#3A4052] hover:bg-[#464D63] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{t.joined ? 'Joined · View Leaderboard' : 'Details'}</span>
                <span className="w-5 h-5 rounded-full bg-white text-[#282D3D] flex items-center justify-center">
                  <Info className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Tournament Details Modal */}
      {selectedTournament && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#282D3D] rounded-xl border border-[#3E455B] overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-[#3A4054] flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">{selectedTournament.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedTournament(null)}
                className="text-[#8C94AA] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-[#B4BAC9] leading-relaxed">
                {selectedTournament.description}
              </p>
              <div className="grid grid-cols-3 gap-2 bg-[#1F2433] rounded-lg p-3 text-center">
                <div>
                  <p className="text-xs text-[#8C94AA]">Prize Pool</p>
                  <p className="text-sm font-bold text-[#0FAF59] font-mono-num">
                    {selectedTournament.prizePool}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8C94AA]">Entry Fee</p>
                  <p className="text-sm font-bold text-white font-mono-num">
                    {selectedTournament.entryFee}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8C94AA]">Traders</p>
                  <p className="text-sm font-bold text-white font-mono-num">
                    {selectedTournament.participants.toLocaleString()}
                  </p>
                </div>
              </div>

              {selectedTournament.status === 'ACTIVE NOW' && (
                <button
                  type="button"
                  onClick={() => {
                    onJoinTournament(selectedTournament.id);
                    setSelectedTournament({ ...selectedTournament, joined: true });
                  }}
                  disabled={selectedTournament.joined}
                  className={`w-full h-11 rounded-lg font-bold text-sm transition-colors cursor-pointer ${
                    selectedTournament.joined
                      ? 'bg-[#0FAF59]/20 text-[#0FAF59] border border-[#0FAF59]/40'
                      : 'bg-[#0FAF59] hover:bg-[#13BF63] text-white'
                  }`}
                >
                  {selectedTournament.joined
                    ? '✓ Successfully Registered'
                    : `Join Tournament (${selectedTournament.entryFee})`}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- HELP VIEW (IMG_0172) ---------------- */
export const HelpView: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [subMode, setSubMode] = useState<'main' | 'faq' | 'tutorials' | 'support'>('main');
  const [ticketText, setTicketText] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  if (subMode !== 'main') {
    return (
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5 max-w-3xl w-full mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={() => setSubMode('main')}
            className="flex items-center gap-1.5 text-sm font-semibold text-[#2B99FF] hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back to Help</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C94AA] hover:text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {subMode === 'faq' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-3">FAQ Database</h2>
            {FAQ_DATABASE.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#262B3A] rounded-xl p-4 border border-white/[0.05]"
              >
                <h3 className="text-sm font-bold text-white mb-1.5">{item.q}</h3>
                <p className="text-xs sm:text-sm text-[#9BA3B8] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        )}

        {subMode === 'tutorials' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-3">Trading Tutorials</h2>
            {[
              {
                title: '1. Placing Your First Buy / Sell Trade',
                desc: 'Select an asset pair like CAD/CHF (92%), set expiration time and investment amount, then tap Buy (green) or Sell (red).',
              },
              {
                title: '2. Using Pending Trades',
                desc: 'Enable PENDING TRADE to automatically enter when price crosses your target level without watching the chart continuously.',
              },
              {
                title: '3. Reading Candlestick Wicks',
                desc: 'Green bodies indicate closing price above open; coral-red bodies indicate price closed lower. Long wicks signal rejection zones.',
              },
            ].map((tut, idx) => (
              <div
                key={idx}
                className="bg-[#262B3A] rounded-xl p-4 border border-white/[0.05]"
              >
                <h3 className="text-sm font-bold text-[#2B99FF] mb-1">{tut.title}</h3>
                <p className="text-xs sm:text-sm text-[#B4BAC9] leading-relaxed">{tut.desc}</p>
              </div>
            ))}
          </div>
        )}

        {subMode === 'support' && (
          <div className="bg-[#262B3A] rounded-xl p-5 border border-white/[0.05]">
            <h2 className="text-xl font-bold text-white mb-2">Contact Support</h2>
            {ticketSent ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#0FAF59] mx-auto" />
                <p className="text-sm font-semibold text-white">
                  Your support message has been submitted!
                </p>
                <p className="text-xs text-[#8C94AA]">
                  Average response time is under 15 minutes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTicketSent(false);
                    setTicketText('');
                    setSubMode('main');
                  }}
                  className="px-5 py-2 rounded-lg bg-[#2B99FF] text-white text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (ticketText.trim()) setTicketSent(true);
                }}
                className="space-y-4"
              >
                <p className="text-xs text-[#8C94AA]">
                  Describe your question or transaction ID and our support desk will reply.
                </p>
                <textarea
                  rows={4}
                  value={ticketText}
                  onChange={(e) => setTicketText(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full p-3 rounded-lg bg-[#1B1F2D] border border-[#3E455B] text-sm text-white placeholder-[#6D768E] focus:outline-none focus:border-[#2B99FF]"
                />
                <button
                  type="submit"
                  className="w-full h-11 rounded-lg bg-[#2B99FF] hover:bg-[#238AE8] text-white font-semibold text-sm cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-5 py-5 max-w-xl w-full mx-auto flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[20px] font-bold text-white">Help</h1>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C94AA] hover:text-white p-1 cursor-pointer"
            aria-label="Close help"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* FAQ Section matching IMG_0172 */}
        <button
          type="button"
          onClick={() => setSubMode('faq')}
          className="w-full py-6 flex flex-col items-center text-center group cursor-pointer"
        >
          <HelpGridIcon />
          <span className="mt-4 text-[18px] font-bold text-white group-hover:text-[#2B99FF] transition-colors">
            FAQ
          </span>
          <span className="mt-1 text-[14px] text-[#6E7790]">Open the database</span>
        </button>

        <div className="h-px w-full bg-[#363C50]" />

        {/* Tutorials Section matching IMG_0172 */}
        <button
          type="button"
          onClick={() => setSubMode('tutorials')}
          className="w-full py-6 flex flex-col items-center text-center group cursor-pointer"
        >
          <HelpGradCapIcon />
          <span className="mt-4 text-[18px] font-bold text-white group-hover:text-[#2B99FF] transition-colors">
            Tutorials
          </span>
          <span className="mt-1 text-[14px] text-[#6E7790]">Use the hints</span>
        </button>

        <div className="h-px w-full bg-[#363C50]" />
      </div>

      {/* Bottom Support Card matching IMG_0172 */}
      <div className="mt-8 mb-4 rounded-xl bg-[#222737] border border-white/[0.04] p-6 flex flex-col items-center text-center">
        <SupportQuestionBubbleIcon />
        <p className="mt-3 text-[15px] font-medium text-white max-w-[240px] leading-snug">
          Didn&apos;t find an answer to your question?
        </p>
        <button
          type="button"
          onClick={() => setSubMode('support')}
          className="mt-2 text-[15px] font-bold text-[#2188F6] hover:text-[#55A7FF] cursor-pointer"
        >
          Contact support
        </button>
      </div>
    </div>
  );
};

/* ---------------- MORE VIEW (IMG_0174) ---------------- */
export const MoreView: React.FC<{
  trades: Trade[];
  onClose: () => void;
  onLogout: () => void;
  onOpenDeposit: () => void;
  onNavigateChart: () => void;
}> = ({ trades, onClose, onLogout, onOpenDeposit, onNavigateChart }) => {
  const [drawer, setDrawer] = useState<
    null | 'market' | 'analytics' | 'top' | 'signals' | 'withdrawal' | 'payments' | 'trades' | 'settings' | 'install' | 'join'
  >(null);
  const [signals] = useState<SignalItem[]>(INITIAL_SIGNALS);

  if (drawer) {
    return (
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 max-w-3xl w-full mx-auto">
        <div className="flex items-center justify-between mb-5">
          <button
            type="button"
            onClick={() => setDrawer(null)}
            className="flex items-center gap-1.5 text-sm font-semibold text-[#2B99FF] hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back to More</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C94AA] hover:text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {drawer === 'signals' && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white mb-2">Live Market Signals</h2>
            {signals.map((s) => (
              <div
                key={s.id}
                className="bg-[#282D3D] rounded-xl p-4 flex items-center justify-between border border-white/[0.04]"
              >
                <div>
                  <p className="text-sm font-bold text-white">{s.symbol}</p>
                  <p className="text-xs text-[#8C94AA]">
                    {s.timeframe} · {s.timeAgo} · Payout {s.payout}%
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onNavigateChart}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase flex items-center gap-1 cursor-pointer ${
                    s.direction === 'buy'
                      ? 'bg-[#0FAF59]/20 text-[#0FAF59] border border-[#0FAF59]/40'
                      : 'bg-[#E95B4D]/20 text-[#E95B4D] border border-[#E95B4D]/40'
                  }`}
                >
                  {s.direction === 'buy' ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownLeft className="w-3.5 h-3.5" />}
                  <span>{s.direction}</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {drawer === 'market' && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white mb-2">Promo Market (4)</h2>
            {[
              { title: 'Risk-Free Trade $10', desc: 'Cancel a losing trade up to $10 once.', tag: '500 pts' },
              { title: 'Cashback 10% Boost', desc: 'Get 10% cashback on net turnover for 7 days.', tag: '1,200 pts' },
              { title: 'Deposit Bonus +50%', desc: 'Apply code TRADE50 on next deposit.', tag: 'Active' },
              { title: 'VIP Signal Pack', desc: 'Priority multi-timeframe alerts.', tag: '800 pts' },
            ].map((m, i) => (
              <div key={i} className="bg-[#282D3D] rounded-xl p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-white">{m.title}</p>
                  <p className="text-xs text-[#8C94AA]">{m.desc}</p>
                </div>
                <span className="px-3 py-1 rounded-md bg-[#2B99FF] text-white text-xs font-bold shrink-0">
                  {m.tag}
                </span>
              </div>
            ))}
          </div>
        )}

        {drawer === 'analytics' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white">Trading Analytics</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Total Trades', val: String(trades.length) },
                {
                  label: 'Win Rate',
                  val:
                    trades.filter((t) => t.status !== 'active').length > 0
                      ? `${Math.round(
                          (trades.filter((t) => t.status === 'won').length /
                            trades.filter((t) => t.status !== 'active').length) *
                            100
                        )}%`
                      : '0%',
                },
                {
                  label: 'Volume',
                  val: `$${trades.reduce((a, b) => a + b.amount, 0).toLocaleString()}`,
                },
                {
                  label: 'Net P/L',
                  val: `$${trades.reduce((a, b) => a + b.profit, 0).toFixed(2)}`,
                },
              ].map((stat, idx) => (
                <div key={idx} className="bg-[#282D3D] rounded-xl p-4 text-center">
                  <p className="text-xs text-[#8C94AA]">{stat.label}</p>
                  <p className="text-lg font-bold text-white font-mono-num mt-1">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {drawer === 'top' && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white mb-2">TOP Traders Today</h2>
            {[
              { rank: 1, name: 'Arif_FX', profit: '+$18,420.00' },
              { rank: 2, name: 'Elena_K', profit: '+$14,105.50' },
              { rank: 3, name: 'Rahim_Trader', profit: '+$11,890.00' },
              { rank: 4, name: 'MacroSniper', profit: '+$9,440.20' },
            ].map((row) => (
              <div key={row.rank} className="bg-[#282D3D] rounded-xl px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#363C50] text-xs font-bold flex items-center justify-center">
                    {row.rank}
                  </span>
                  <span className="text-sm font-bold text-white">{row.name}</span>
                </div>
                <span className="text-sm font-bold text-[#0FAF59] font-mono-num">{row.profit}</span>
              </div>
            ))}
          </div>
        )}

        {drawer === 'trades' && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white">Trade History</h2>
            {trades.length === 0 ? (
              <div className="bg-[#282D3D] rounded-xl p-8 text-center text-sm text-[#8C94AA]">
                No trades placed yet. Open the chart and click Buy or Sell to start trading.
              </div>
            ) : (
              trades.map((tr) => (
                <div key={tr.id} className="bg-[#282D3D] rounded-xl px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {tr.symbol}{' '}
                      <span className={tr.direction === 'buy' ? 'text-[#0FAF59]' : 'text-[#E95B4D]'}>
                        ({tr.direction.toUpperCase()})
                      </span>
                    </p>
                    <p className="text-xs text-[#8C94AA] font-mono-num">
                      Entry {tr.entryPrice} · {tr.accountType}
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
                        ? 'ACTIVE'
                        : tr.profit >= 0
                        ? `+$${tr.profit.toFixed(2)}`
                        : `-$${Math.abs(tr.profit).toFixed(2)}`}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {(drawer === 'withdrawal' || drawer === 'payments' || drawer === 'settings' || drawer === 'install' || drawer === 'join') && (
          <div className="bg-[#282D3D] rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-bold text-white capitalize">{drawer}</h2>
            <p className="text-sm text-[#B4BAC9]">
              {drawer === 'withdrawal' &&
                'Available Live balance can be withdrawn via Bank Card, Crypto (USDT TRC20), or local mobile wallets.'}
              {drawer === 'payments' && 'No pending deposit or withdrawal transactions in your ledger.'}
              {drawer === 'settings' &&
                'Interface theme: Dark Slate · Timezone: UTC+6 · Sound alerts: Enabled · 1-Click Trade: Ready.'}
              {drawer === 'install' &&
                'Install Market QX as a standalone app on Android, iOS Safari, Windows, or macOS via browser Install / Add to Home Screen.'}
              {drawer === 'join' &&
                'Join our official trading community channels for daily market analysis and tournament updates.'}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 max-w-2xl w-full mx-auto flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-[20px] font-bold text-white">More</h1>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C94AA] hover:text-white p-1 cursor-pointer"
            aria-label="Close more"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 4 Raised Menu Cards matching IMG_0174 */}
        <div className="space-y-3 mb-6">
          {[
            { id: 'market' as const, label: 'Market', icon: MarketCoinsIcon, badge: 4 },
            { id: 'analytics' as const, label: 'Analytics', icon: AnalyticsDonutIcon },
            { id: 'top' as const, label: 'TOP', icon: Briefcase },
            { id: 'signals' as const, label: 'Signals', icon: SignalsRadarIcon },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDrawer(item.id)}
                className="w-full bg-[#282D3D] hover:bg-[#31374A] rounded-lg px-4 py-3.5 flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <Icon className="w-5 h-5 text-white" />
                  <span className="text-[16px] font-semibold text-white">{item.label}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  {item.badge && (
                    <span className="w-5 h-5 rounded-full bg-[#2B99FF] text-white text-[11px] font-bold flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-[#9BA3B8]" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Action Links matching IMG_0174 */}
        <div className="space-y-1 mb-5">
          <button
            type="button"
            onClick={onOpenDeposit}
            className="w-full text-left py-2.5 px-1 text-[16px] font-medium text-white hover:text-[#2B99FF] transition-colors cursor-pointer"
          >
            Deposit
          </button>
          <button
            type="button"
            onClick={() => setDrawer('withdrawal')}
            className="w-full text-left py-2.5 px-1 text-[16px] font-medium text-white hover:text-[#2B99FF] transition-colors cursor-pointer"
          >
            Withdrawal
          </button>
          <button
            type="button"
            onClick={() => setDrawer('payments')}
            className="w-full text-left py-2.5 px-1 text-[16px] font-medium text-white hover:text-[#2B99FF] transition-colors cursor-pointer"
          >
            Payments
          </button>
          <button
            type="button"
            onClick={() => setDrawer('trades')}
            className="w-full text-left py-2.5 px-1 text-[16px] font-medium text-white hover:text-[#2B99FF] transition-colors cursor-pointer"
          >
            Trades
          </button>
        </div>

        <div className="h-px w-full bg-[#363C50] mb-5" />

        {/* Settings & Logout Row matching IMG_0174 */}
        <div className="flex items-center justify-between mb-6 px-1">
          <button
            type="button"
            onClick={() => setDrawer('settings')}
            className="flex items-center gap-2.5 text-[16px] font-medium text-[#2B99FF] hover:text-[#5EAEFF] cursor-pointer"
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-2 text-[16px] font-medium text-[#E05342] hover:text-[#FF7362] cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Bottom Install App & Join Us Buttons matching IMG_0174 */}
      <div className="grid grid-cols-2 gap-3 pb-4">
        <button
          type="button"
          onClick={() => setDrawer('install')}
          className="h-11 rounded-lg bg-[#1A2F52] hover:bg-[#213B66] border border-[#28477A] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <AndroidIcon className="w-4 h-4 text-[#2B99FF]" />
          <span>Install App</span>
        </button>

        <button
          type="button"
          onClick={() => setDrawer('join')}
          className="h-11 rounded-lg bg-[#1A2F52] hover:bg-[#213B66] border border-[#28477A] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <JoinUsChatIcon className="w-4 h-4 text-[#2B99FF]" />
          <span>Join Us</span>
        </button>
      </div>
    </div>
  );
};

/* ---------------- PROFILE VIEW ---------------- */
export const ProfileView: React.FC<{
  email: string;
  liveBalance: number;
  demoBalance: number;
  accountType: AccountType;
  onSwitchAccount: (acc: AccountType) => void;
  onRefillDemo: () => void;
  onOpenDeposit: () => void;
  onLogout: () => void;
}> = ({
  email,
  liveBalance,
  demoBalance,
  accountType,
  onSwitchAccount,
  onRefillDemo,
  onOpenDeposit,
  onLogout,
}) => {
  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5 max-w-2xl w-full mx-auto space-y-4">
      <div className="bg-[#282D3D] rounded-xl p-5 border border-white/[0.05] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-full bg-[#2B99FF]/20 border border-[#2B99FF]/40 flex items-center justify-center text-[#2B99FF] shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold text-white truncate">{email}</p>
            <p className="text-xs text-[#0FAF59] flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Trader · ID #8492014</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="px-3.5 py-2 rounded-lg bg-[#E05342]/15 text-[#E05342] text-xs font-bold hover:bg-[#E05342]/25 cursor-pointer shrink-0"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div
          className={`rounded-xl p-5 border transition-colors ${
            accountType === 'LIVE'
              ? 'bg-[#282D3D] border-[#0FAF59]'
              : 'bg-[#252A38] border-white/[0.05]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#0FAF59] flex items-center gap-1.5">
              <Wallet className="w-4 h-4" /> LIVE ACCOUNT
            </span>
            {accountType === 'LIVE' && (
              <span className="text-[11px] font-bold text-white bg-[#0FAF59] px-2 py-0.5 rounded">
                ACTIVE
              </span>
            )}
          </div>
          <p className="text-2xl font-extrabold text-white font-mono-num mb-4">
            ${liveBalance.toFixed(2)}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onSwitchAccount('LIVE')}
              className="flex-1 py-2 rounded-lg bg-[#353C50] hover:bg-[#414961] text-xs font-bold text-white cursor-pointer"
            >
              Select Live
            </button>
            <button
              type="button"
              onClick={onOpenDeposit}
              className="flex-1 py-2 rounded-lg bg-[#0FAF59] hover:bg-[#13BF63] text-xs font-bold text-white cursor-pointer"
            >
              Deposit
            </button>
          </div>
        </div>

        <div
          className={`rounded-xl p-5 border transition-colors ${
            accountType === 'DEMO'
              ? 'bg-[#282D3D] border-[#2B99FF]'
              : 'bg-[#252A38] border-white/[0.05]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#F59E0B] flex items-center gap-1.5">
              <Award className="w-4 h-4" /> DEMO ACCOUNT
            </span>
            {accountType === 'DEMO' && (
              <span className="text-[11px] font-bold text-white bg-[#2B99FF] px-2 py-0.5 rounded">
                ACTIVE
              </span>
            )}
          </div>
          <p className="text-2xl font-extrabold text-white font-mono-num mb-4">
            ${demoBalance.toFixed(2)}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onSwitchAccount('DEMO')}
              className="flex-1 py-2 rounded-lg bg-[#353C50] hover:bg-[#414961] text-xs font-bold text-white cursor-pointer"
            >
              Select Demo
            </button>
            <button
              type="button"
              onClick={onRefillDemo}
              className="flex-1 py-2 rounded-lg bg-[#2B99FF] hover:bg-[#238AE8] text-xs font-bold text-white cursor-pointer"
            >
              Refill $10k
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#282D3D] rounded-xl p-4 border border-white/[0.05] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CreditCard className="w-5 h-5 text-[#2B99FF]" />
          <div>
            <p className="text-sm font-bold text-white">Fast Payment Methods</p>
            <p className="text-xs text-[#8C94AA]">Visa / Mastercard / USDT / bKash / Nagad</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenDeposit}
          className="px-3.5 py-1.5 rounded-lg bg-[#0FAF59] text-white text-xs font-bold cursor-pointer"
        >
          Top Up
        </button>
      </div>
    </div>
  );
};

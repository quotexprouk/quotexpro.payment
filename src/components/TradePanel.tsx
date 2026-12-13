import React, { useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, Minus, Plus, Search, X } from 'lucide-react';
import { AssetPair } from '../types';
import { ASSET_PAIRS } from '../data/mockMarket';
import { PairFlags } from './Icons';

interface TradePanelProps {
  selectedPair: AssetPair;
  onSelectPair: (pair: AssetPair) => void;
  investment: number;
  onChangeInvestment: (val: number) => void;
  durationSec: number;
  onChangeDurationSec: (sec: number) => void;
  pendingEnabled: boolean;
  onTogglePending: () => void;
  pendingTriggerPrice: string;
  onChangePendingPrice: (val: string) => void;
  onPlaceTrade: (direction: 'buy' | 'sell') => void;
  currentPrice: number;
  onRequireDeposit?: () => void;
}

export const TradePanel: React.FC<TradePanelProps> = ({
  selectedPair,
  onSelectPair,
  investment,
  onChangeInvestment,
  durationSec,
  onChangeDurationSec,
  pendingEnabled,
  onTogglePending,
  pendingTriggerPrice,
  onChangePendingPrice,
  onPlaceTrade,
  currentPrice,
  onRequireDeposit,
}) => {
  const [pairModalOpen, setPairModalOpen] = useState(false);
  const [pairSearch, setPairSearch] = useState('');
  const [pairCategory, setPairCategory] = useState<string>('All');
  const [timeSwitchClock, setTimeSwitchClock] = useState(true);
  const [timeMenuOpen, setTimeMenuOpen] = useState(false);

  const payoutAmount = (investment * (1 + selectedPair.payout / 100)).toFixed(
    Number.isInteger(investment * (1 + selectedPair.payout / 100)) ? 0 : 2
  );

  // Format expiration clock string matching "16:36"
  const getExpirationLabel = () => {
    if (!timeSwitchClock) {
      const m = Math.floor(durationSec / 60);
      const s = durationSec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    const target = new Date(Date.now() + durationSec * 1000);
    const utcMs = target.getTime() + target.getTimezoneOffset() * 60000;
    const utcPlus6 = new Date(utcMs + 6 * 3600000);
    return `${String(utcPlus6.getHours()).padStart(2, '0')}:${String(utcPlus6.getMinutes()).padStart(2, '0')}`;
  };

  const filteredPairs = ASSET_PAIRS.filter((p) => {
    const matchCat = pairCategory === 'All' || p.category === pairCategory;
    const matchQ = p.symbol.toLowerCase().includes(pairSearch.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <>
      <div className="w-full lg:w-[310px] xl:w-[330px] shrink-0 bg-[#262B3A] border-t lg:border-t-0 lg:border-l border-white/[0.06] px-4 py-3.5 lg:py-5 flex flex-col justify-between gap-3.5">
        {/* Row 1: Asset Pair Selector & PENDING TRADE switch */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => (onRequireDeposit ? onRequireDeposit() : setPairModalOpen(true))}
            className="flex items-center gap-2 min-w-0 hover:bg-[#31374A] rounded-md px-1.5 py-1 -ml-1.5 transition-colors cursor-pointer"
          >
            <PairFlags base={selectedPair.baseCountry} quote={selectedPair.quoteCountry} />
            <span className="text-[14px] font-bold text-white truncate max-w-[105px] sm:max-w-[130px]">
              {selectedPair.shortLabel}
            </span>
            <span className="text-[13px] font-bold text-[#F59E0B] tabular-nums shrink-0">
              {selectedPair.payout}%
            </span>
            <ChevronDown className="w-4 h-4 text-[#9BA3B8] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => (onRequireDeposit ? onRequireDeposit() : onTogglePending())}
            className="flex items-center gap-2 shrink-0 cursor-pointer"
            aria-label="Toggle pending trade"
          >
            <span className="text-[11px] font-bold tracking-wide text-[#2B99FF] uppercase">
              PENDING TRADE
            </span>
            <span
              className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                pendingEnabled
                  ? 'bg-[#2B99FF] border border-[#2B99FF]'
                  : 'bg-[#1D2436] border-[1.5px] border-[#2B99FF]'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 rounded-full shadow transition-transform ${
                  pendingEnabled ? 'translate-x-4 bg-white' : 'translate-x-0.5 bg-[#2B99FF]'
                }`}
              />
            </span>
          </button>
        </div>

        {/* Optional Pending Trigger Price Input when toggled ON */}
        {pendingEnabled && (
          <div className="relative">
            <label className="absolute -top-2 left-3 px-1 bg-[#262B3A] text-[10px] font-medium text-[#2B99FF]">
              Trigger Price (Current: {currentPrice.toFixed(selectedPair.decimals)})
            </label>
            <input
              type="text"
              value={pendingTriggerPrice}
              onChange={(e) => onChangePendingPrice(e.target.value)}
              placeholder={currentPrice.toFixed(selectedPair.decimals)}
              className="w-full h-10 px-3 rounded-md bg-transparent border border-[#2B99FF]/60 text-sm font-mono-num text-white focus:outline-none focus:border-[#2B99FF]"
            />
          </div>
        )}

        {/* Row 2: Time & Investment Notched Boxes matching IMG_0166 */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 pt-1">
          {/* Time Box */}
          <div className="relative">
            <label className="absolute -top-2.5 left-3 px-1.5 bg-[#262B3A] text-[11px] font-medium text-[#8C94AA] z-10">
              Time
            </label>
            <button
              type="button"
              onClick={() => (onRequireDeposit ? onRequireDeposit() : setTimeMenuOpen(!timeMenuOpen))}
              className="w-full h-11 px-3.5 rounded-md border border-[#454D63] hover:border-[#606B87] flex items-center justify-between text-left transition-colors cursor-pointer"
            >
              <span className="text-[15px] font-medium text-[#8C94AA] font-mono-num">
                {getExpirationLabel()}
              </span>
            </button>

            {timeMenuOpen && (
              <div className="absolute left-0 bottom-12 lg:bottom-auto lg:top-12 w-full bg-[#2B3040] border border-[#454D63] rounded-lg p-2 shadow-2xl z-30">
                <div className="grid grid-cols-2 gap-1.5 mb-2">
                  {[60, 120, 300, 900].map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => {
                        onChangeDurationSec(sec);
                        setTimeMenuOpen(false);
                      }}
                      className={`py-1.5 rounded text-xs font-mono-num font-semibold cursor-pointer ${
                        durationSec === sec
                          ? 'bg-[#2B99FF] text-white'
                          : 'bg-[#1F2433] text-[#B4BAC9] hover:text-white'
                      }`}
                    >
                      {sec >= 60 ? `${sec / 60}m` : `${sec}s`}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTimeSwitchClock(!timeSwitchClock);
                    setTimeMenuOpen(false);
                  }}
                  className="w-full py-1 text-[11px] font-semibold text-[#2B99FF] hover:underline cursor-pointer"
                >
                  Switch to {timeSwitchClock ? 'Duration' : 'Clock Time'}
                </button>
              </div>
            )}
          </div>

          {/* Investment Box with - / + and SWITCH */}
          <div className="relative">
            <label className="absolute -top-2.5 left-3 px-1.5 bg-[#262B3A] text-[11px] font-medium text-[#8C94AA] z-10">
              Investment
            </label>
            <div className="w-full h-11 px-2 rounded-md border border-[#454D63] flex items-center justify-between gap-1">
              <button
                type="button"
                onClick={() =>
                  onRequireDeposit
                    ? onRequireDeposit()
                    : onChangeInvestment(Math.max(1, investment - (investment >= 100 ? 10 : 5)))
                }
                className="w-7 h-7 rounded-full bg-[#3A4054] hover:bg-[#495169] text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                aria-label="Decrease investment"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-center justify-center min-w-0">
                <input
                  type="number"
                  min={1}
                  max={50000}
                  value={investment}
                  onFocus={() => onRequireDeposit?.()}
                  onChange={(e) => {
                    if (onRequireDeposit) {
                      onRequireDeposit();
                      return;
                    }
                    const v = parseInt(e.target.value, 10);
                    if (!Number.isNaN(v)) onChangeInvestment(Math.max(1, Math.min(50000, v)));
                  }}
                  className="w-12 bg-transparent text-center text-[15px] font-semibold text-white font-mono-num focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="text-[14px] font-semibold text-white ml-0.5">$</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onRequireDeposit
                    ? onRequireDeposit()
                    : onChangeInvestment(Math.min(50000, investment + (investment >= 100 ? 10 : 5)))
                }
                className="w-7 h-7 rounded-full bg-[#3A4054] hover:bg-[#495169] text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                aria-label="Increase investment"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() =>
                onRequireDeposit
                  ? onRequireDeposit()
                  : onChangeInvestment(investment === 100 ? 500 : investment === 500 ? 10 : 100)
              }
              className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2 bg-[#262B3A] text-[10px] font-bold tracking-wider text-[#2B99FF] hover:text-[#63B5FF] cursor-pointer"
            >
              SWITCH
            </button>
          </div>
        </div>

        {/* Row 3: Payout Dotted Line */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-xs font-medium text-[#8C94AA] shrink-0">Payout</span>
          <div className="flex-1 border-b border-dotted border-[#5A627A] translate-y-0.5" />
          <span className="text-[14px] font-bold text-white font-mono-num shrink-0">
            {payoutAmount} $
          </span>
        </div>

        {/* Row 4: Buy & Sell Buttons matching IMG_0166 */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
          <button
            type="button"
            onClick={() => (onRequireDeposit ? onRequireDeposit() : onPlaceTrade('buy'))}
            className="h-12 px-4 rounded-md bg-[#0FAF59] hover:bg-[#13BF63] active:scale-[0.99] text-white font-bold text-[15px] flex items-center justify-between transition-all shadow-[0_6px_18px_rgba(15,175,89,0.28)] cursor-pointer"
          >
            <span>Buy</span>
            <span className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center">
              <ArrowUp className="w-4 h-4 text-white stroke-[2.5]" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => (onRequireDeposit ? onRequireDeposit() : onPlaceTrade('sell'))}
            className="h-12 px-4 rounded-md bg-[#E05342] hover:bg-[#EE5F4E] active:scale-[0.99] text-white font-bold text-[15px] flex items-center justify-between transition-all shadow-[0_6px_18px_rgba(224,83,66,0.28)] cursor-pointer"
          >
            <span>Sell</span>
            <span className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center">
              <ArrowDown className="w-4 h-4 text-white stroke-[2.5]" />
            </span>
          </button>
        </div>

        {/* Desktop quick investment presets */}
        <div className="hidden lg:grid grid-cols-4 gap-1.5 pt-1">
          {[10, 50, 100, 500].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => (onRequireDeposit ? onRequireDeposit() : onChangeInvestment(amt))}
              className={`py-1.5 rounded text-xs font-mono-num font-semibold border transition-colors cursor-pointer ${
                investment === amt
                  ? 'bg-[#2B99FF]/20 border-[#2B99FF] text-white'
                  : 'bg-[#1F2433] border-transparent text-[#8C94AA] hover:text-white'
              }`}
            >
              ${amt}
            </button>
          ))}
        </div>
      </div>

      {/* Asset Pair Selector Modal */}
      {pairModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center sm:p-4">
          <div className="w-full sm:max-w-md bg-[#2B3040] rounded-t-2xl sm:rounded-xl border border-[#3E455B] max-h-[82dvh] flex flex-col overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[#3A4054] flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Select Asset</h3>
              <button
                type="button"
                onClick={() => setPairModalOpen(false)}
                className="text-[#8C94AA] hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 space-y-2.5 border-b border-[#3A4054]">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8C94AA] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pairSearch}
                  onChange={(e) => setPairSearch(e.target.value)}
                  placeholder="Search pair (e.g. CAD/CHF, BTC)..."
                  className="w-full h-10 pl-9 pr-3 rounded-lg bg-[#1C1F2D] border border-[#3E455B] text-sm text-white placeholder-[#6D768E] focus:outline-none focus:border-[#2B99FF]"
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {['All', 'Currencies', 'Crypto', 'Commodities'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPairCategory(cat)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      pairCategory === cat
                        ? 'bg-[#2B99FF] text-white'
                        : 'bg-[#1F2433] text-[#9BA3B8] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#363C50]">
              {filteredPairs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectPair(item);
                    setPairModalOpen(false);
                  }}
                  className={`w-full px-4 py-3 flex items-center justify-between hover:bg-[#343A4D] transition-colors cursor-pointer ${
                    selectedPair.id === item.id ? 'bg-[#343A4D]/70' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <PairFlags base={item.baseCountry} quote={item.quoteCountry} />
                    <div className="text-left">
                      <p className="text-sm font-bold text-white">{item.symbol}</p>
                      <p className="text-[11px] text-[#8C94AA] font-mono-num">
                        {item.basePrice.toFixed(item.decimals)}{' '}
                        <span className={item.change24h >= 0 ? 'text-[#0FAF59]' : 'text-[#E95B4D]'}>
                          ({item.change24h >= 0 ? '+' : ''}{item.change24h}%)
                        </span>
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#F59E0B] font-mono-num">
                    {item.payout}%
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

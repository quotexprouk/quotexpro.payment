import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, Info, MoreHorizontal } from 'lucide-react';
import { AssetPair, Candle, ChartType, TimeframeOption, Trade } from '../types';

interface CandlestickChartProps {
  pair: AssetPair;
  candles: Candle[];
  currentPrice: number;
  activeTrades: Trade[];
  chartType: ChartType;
  timeframe: TimeframeOption;
  onChangeChartType: (t: ChartType) => void;
  onChangeTimeframe: (tf: TimeframeOption) => void;
  onOpenTradesModal: () => void;
  onOpenTournaments: () => void;
  onRequireDeposit?: () => void;
}

export const CandlestickChart: React.FC<CandlestickChartProps> = ({
  pair,
  candles,
  currentPrice,
  activeTrades,
  chartType,
  timeframe,
  onChangeChartType,
  onChangeTimeframe,
  onOpenTradesModal,
  onOpenTournaments,
  onRequireDeposit,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [size, setSize] = useState({ width: 390, height: 420 });
  const [visibleCount, setVisibleCount] = useState(26);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [promoCollapsed, setPromoCollapsed] = useState(false);
  const [clockText, setClockText] = useState('16:35:17 UTC+6');

  // Mutable animation & interaction refs for 60fps silky-smooth rendering
  const candlesRef = useRef(candles);
  const targetPriceRef = useRef(currentPrice);
  const animatedPriceRef = useRef(currentPrice);
  const yMinSmoothRef = useRef<number | null>(null);
  const yMaxSmoothRef = useRef<number | null>(null);
  const panFloatRef = useRef(0); // continuous candle offset: + pans right (shows past), - pans left (shows future / past edge)
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragLastXRef = useRef(0);
  const hoverPosRef = useRef<{ x: number; y: number } | null>(null);
  const visibleCountRef = useRef(visibleCount);
  const sizeRef = useRef(size);
  const pairRef = useRef(pair);
  const activeTradesRef = useRef(activeTrades);
  const chartTypeRef = useRef(chartType);
  const timeframeRef = useRef(timeframe);

  useEffect(() => {
    candlesRef.current = candles;
  }, [candles]);

  useEffect(() => {
    targetPriceRef.current = currentPrice;
  }, [currentPrice]);

  useEffect(() => {
    visibleCountRef.current = visibleCount;
  }, [visibleCount]);

  useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  useEffect(() => {
    pairRef.current = pair;
    animatedPriceRef.current = currentPrice;
    yMinSmoothRef.current = null;
    yMaxSmoothRef.current = null;
    panFloatRef.current = 0;
    velocityRef.current = 0;
  }, [pair.id]);

  useEffect(() => {
    activeTradesRef.current = activeTrades;
  }, [activeTrades]);

  useEffect(() => {
    chartTypeRef.current = chartType;
  }, [chartType]);

  useEffect(() => {
    timeframeRef.current = timeframe;
  }, [timeframe]);

  // Live UTC+6 clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const utcPlus6 = new Date(utcMs + 6 * 3600000);
      const hh = String(utcPlus6.getHours()).padStart(2, '0');
      const mm = String(utcPlus6.getMinutes()).padStart(2, '0');
      const ss = String(utcPlus6.getSeconds()).padStart(2, '0');
      setClockText(`${hh}:${mm}:${ss} UTC+6`);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // ResizeObserver for Mobile, Tablet, Windows Laptop, macOS
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.floor(entry.contentRect.width);
        const h = Math.floor(entry.contentRect.height);
        if (w > 0 && h > 0) {
          setSize({ width: w, height: h });
          if (w >= 960) setVisibleCount(56);
          else if (w >= 640) setVisibleCount(40);
          else setVisibleCount(26);
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // 60fps Smooth Canvas Render Loop
  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      const allCandles = candlesRef.current;
      const { width, height } = sizeRef.current;
      const curPair = pairRef.current;
      const vCount = visibleCountRef.current;

      if (canvas && allCandles.length > 0 && width > 0 && height > 0) {
        // 1. Smoothly interpolate animated price toward targetPrice
        const targetP = targetPriceRef.current;
        const diffP = targetP - animatedPriceRef.current;
        if (Math.abs(diffP) > 1e-9) {
          animatedPriceRef.current += diffP * 0.24;
        } else {
          animatedPriceRef.current = targetP;
        }
        const livePrice = animatedPriceRef.current;

        // 2. Apply smooth pan inertia when released
        const tfSec =
          timeframeRef.current === '5s'
            ? 5
            : timeframeRef.current === '15s'
            ? 15
            : timeframeRef.current === '1m'
            ? 60
            : 300;
        const slotW = width / vCount;

        if (!isDraggingRef.current && Math.abs(velocityRef.current) > 0.001) {
          panFloatRef.current += velocityRef.current;
          velocityRef.current *= 0.91;
          // Allow scrolling completely across screen on BOTH left & right ends
          const maxLeftPan = allCandles.length - 1;
          const minRightPan = -(vCount - 1);
          if (panFloatRef.current > maxLeftPan) {
            panFloatRef.current = maxLeftPan;
            velocityRef.current = 0;
          } else if (panFloatRef.current < minRightPan) {
            panFloatRef.current = minRightPan;
            velocityRef.current = 0;
          }
        }

        const dpr = window.devicePixelRatio || 1;
        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
          canvas.width = width * dpr;
          canvas.height = height * dpr;
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          // Background #1C1F2D
          ctx.fillStyle = '#1C1F2D';
          ctx.fillRect(0, 0, width, height);

          const bottomAxisHeight = 28;
          const topPad = 36;
          const plotH = height - bottomAxisHeight - topPad;

          // Position of the latest candle in slot coordinates:
          // At pan=0, latest candle sits at ~64% across full width (leaves room for future trade lines & right numbers)
          const defaultLastSlot = vCount * 0.64;
          const lastCandleSlot = defaultLastSlot + panFloatRef.current;

          // Determine visible index window (with 2 extra buffer candles for partial edges)
          const firstSlot = 0;
          const minVisIdx = Math.max(0, Math.floor(allCandles.length - 1 - (lastCandleSlot - firstSlot)) - 2);
          const maxVisIdx = Math.min(allCandles.length - 1, Math.ceil(allCandles.length - 1 + (vCount - lastCandleSlot)) + 2);

          // Compute target Y bounds from visible candles (or nearby candles if scrolled far right)
          let minPrice = Infinity;
          let maxPrice = -Infinity;
          for (let i = minVisIdx; i <= maxVisIdx; i++) {
            const c = allCandles[i];
            const isLast = i === allCandles.length - 1;
            const cHigh = isLast ? Math.max(c.high, livePrice) : c.high;
            const cLow = isLast ? Math.min(c.low, livePrice) : c.low;
            if (cLow < minPrice) minPrice = cLow;
            if (cHigh > maxPrice) maxPrice = cHigh;
          }
          if (!Number.isFinite(minPrice) || !Number.isFinite(maxPrice)) {
            const refSlice = allCandles.slice(-16);
            minPrice = Math.min(...refSlice.map((c) => c.low), livePrice);
            maxPrice = Math.max(...refSlice.map((c) => c.high), livePrice);
          }

          // Include live price in range when live candle is near viewport
          if (lastCandleSlot > -5 && lastCandleSlot < vCount + 12) {
            minPrice = Math.min(minPrice, livePrice);
            maxPrice = Math.max(maxPrice, livePrice);
          }

          const rawRange = maxPrice - minPrice || curPair.basePrice * 0.002;
          const targetYMin = minPrice - rawRange * 0.22;
          const targetYMax = maxPrice + rawRange * 0.22;

          if (yMinSmoothRef.current === null || yMaxSmoothRef.current === null) {
            yMinSmoothRef.current = targetYMin;
            yMaxSmoothRef.current = targetYMax;
          } else {
            yMinSmoothRef.current += (targetYMin - yMinSmoothRef.current) * 0.16;
            yMaxSmoothRef.current += (targetYMax - yMaxSmoothRef.current) * 0.16;
          }

          const yMin = yMinSmoothRef.current;
          const yMax = yMaxSmoothRef.current;

          const priceToY = (p: number) =>
            topPad + plotH - ((p - yMin) / (yMax - yMin)) * plotH;
          const yToPrice = (y: number) =>
            yMin + ((topPad + plotH - y) / plotH) * (yMax - yMin);
          const idxToX = (idx: number) =>
            (lastCandleSlot - (allCandles.length - 1 - idx) + 0.5) * slotW;

          // Horizontal Grid Lines extending across FULL width (behind right-side round numbers!)
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
          ctx.lineWidth = 1;
          const gridRows = 4;
          const gridLinesData: { y: number; label: string }[] = [];

          for (let i = 0; i < gridRows; i++) {
            const frac = 0.14 + (i / (gridRows - 1)) * 0.72;
            const y = Math.round(topPad + plotH * frac) + 0.5;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();

            const priceVal = yToPrice(y);
            gridLinesData.push({ y, label: priceVal.toFixed(curPair.decimals) });
          }

          // Vertical Grid Lines + Bottom Time Labels aligned to exact Candle Opening boundaries
          const timeStep = Math.max(4, Math.floor(vCount / 4));
          const anchorSlot = Math.floor(-lastCandleSlot / timeStep) * timeStep;
          ctx.font = '500 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';

          for (let rel = anchorSlot - timeStep; rel <= vCount - lastCandleSlot + timeStep * 2; rel += timeStep) {
            const candleIdx = allCandles.length - 1 + rel;
            const openX = Math.round(idxToX(candleIdx) - slotW / 2) + 0.5;
            if (openX < -30 || openX > width + 30) continue;

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
            ctx.beginPath();
            ctx.moveTo(openX, 0);
            ctx.lineTo(openX, height - bottomAxisHeight);
            ctx.stroke();

            const lastTime = allCandles[allCandles.length - 1].time;
            const labelTime =
              candleIdx >= 0 && candleIdx < allCandles.length
                ? allCandles[candleIdx].time
                : lastTime + (candleIdx - (allCandles.length - 1)) * tfSec;

            const d = new Date(labelTime * 1000);
            const tStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
            ctx.fillStyle = '#9BA3B8';
            ctx.fillText(tStr, openX, height - bottomAxisHeight + 8);
          }

          // Draw Candles / Area / Bars across FULL canvas width (passes right behind round price labels!)
          if (chartTypeRef.current === 'area') {
            ctx.beginPath();
            let started = false;
            for (let i = minVisIdx; i <= maxVisIdx; i++) {
              const c = allCandles[i];
              const isLast = i === allCandles.length - 1;
              const closeP = isLast ? livePrice : c.close;
              const x = idxToX(i);
              const y = priceToY(closeP);
              if (!started) {
                ctx.moveTo(x, y);
                started = true;
              } else {
                ctx.lineTo(x, y);
              }
            }
            ctx.strokeStyle = '#2B99FF';
            ctx.lineWidth = 2;
            ctx.stroke();

            if (started) {
              ctx.lineTo(idxToX(maxVisIdx), topPad + plotH);
              ctx.lineTo(idxToX(minVisIdx), topPad + plotH);
              ctx.closePath();
              const grad = ctx.createLinearGradient(0, topPad, 0, topPad + plotH);
              grad.addColorStop(0, 'rgba(43, 153, 255, 0.28)');
              grad.addColorStop(1, 'rgba(43, 153, 255, 0.0)');
              ctx.fillStyle = grad;
              ctx.fill();
            }
          } else {
            const candleW = Math.max(4, Math.min(18, slotW * 0.68));
            for (let i = minVisIdx; i <= maxVisIdx; i++) {
              const c = allCandles[i];
              const isLast = i === allCandles.length - 1;
              // Sync active candle closing/opening & wicks seamlessly with livePrice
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

              if (chartTypeRef.current === 'bars') {
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(cx - candleW / 2, yOpen);
                ctx.lineTo(cx, yOpen);
                ctx.moveTo(cx, yClose);
                ctx.lineTo(cx + candleW / 2, yClose);
                ctx.stroke();
              } else {
                const bodyTop = Math.min(yOpen, yClose);
                const bodyH = Math.max(2, Math.abs(yClose - yOpen));
                ctx.fillStyle = color;
                ctx.fillRect(cx - candleW / 2, bodyTop, candleW, bodyH);
              }

              // Render crisp BUY / SELL signals attached to candles
              if (i >= 2) {
                const prev1 = allCandles[i - 1];
                const prev2 = allCandles[i - 2];
                const isBuySignal =
                  isLast
                    ? isUp && livePrice > cOpen
                    : isUp && prev1.close < prev1.open && prev2.close < prev2.open;
                const isSellSignal =
                  isLast
                    ? !isUp && livePrice < cOpen
                    : !isUp && prev1.close > prev1.open && prev2.close > prev2.open;

                if (isBuySignal) {
                  const badgeY = Math.min(height - bottomAxisHeight - 16, yLow + 15);
                  ctx.fillStyle = 'rgba(15, 175, 89, 0.94)';
                  ctx.beginPath();
                  ctx.roundRect(cx - 17, badgeY - 8, 34, 15, 4);
                  ctx.fill();
                  ctx.fillStyle = '#FFFFFF';
                  ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
                  ctx.textAlign = 'center';
                  ctx.textBaseline = 'middle';
                  ctx.fillText('▲ BUY', cx, badgeY);
                } else if (isSellSignal) {
                  const badgeY = Math.max(topPad + 10, yHigh - 15);
                  ctx.fillStyle = 'rgba(233, 91, 77, 0.94)';
                  ctx.beginPath();
                  ctx.roundRect(cx - 18, badgeY - 8, 36, 15, 4);
                  ctx.fill();
                  ctx.fillStyle = '#FFFFFF';
                  ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
                  ctx.textAlign = 'center';
                  ctx.textBaseline = 'middle';
                  ctx.fillText('▼ SELL', cx, badgeY);
                }
              }
            }
          }

          // Vertical Trade Window Dashed Lines aligned exactly with Active Candle Opening & Closing
          const lastCandle = allCandles[allCandles.length - 1];
          const lastX = idxToX(allCandles.length - 1);
          const beginX = Math.round(lastX - slotW / 2) + 0.5;
          const endX = Math.round(lastX + Math.max(2.5, vCount * 0.14) * slotW) + 0.5;

          const nowUtc = new Date();
          const secRemain = 59 - nowUtc.getSeconds();
          const openD = new Date(lastCandle.time * 1000);
          const openStr = `${String(openD.getHours()).padStart(2, '0')}:${String(openD.getMinutes()).padStart(2, '0')}`;
          const closeD = new Date((lastCandle.time + tfSec) * 1000);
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
            ctx.beginPath();
            ctx.moveTo(beginX - 14, 5);
            ctx.lineTo(beginX - 8, 8.5);
            ctx.lineTo(beginX - 14, 12);
            ctx.closePath();
            ctx.fill();
          }
          if (endX > 10 && endX < width - 90) {
            ctx.textAlign = 'left';
            ctx.fillText(`End of trade (${closeStr})`, endX + 8, 16);
            ctx.fillStyle = '#9BA3B8';
            ctx.fillText(`00:${String(secRemain).padStart(2, '0')}`, endX + 8, 30);
            ctx.fillStyle = '#8C94AA';
            ctx.beginPath();
            ctx.moveTo(endX + 14, 5);
            ctx.lineTo(endX + 8, 8.5);
            ctx.lineTo(endX + 14, 12);
            ctx.closePath();
            ctx.fill();
          }

          // Active Trades Entry Lines
          activeTradesRef.current
            .filter((t) => t.pairId === curPair.id && t.status === 'active')
            .forEach((trade) => {
              const ty = priceToY(trade.entryPrice);
              const tColor = trade.direction === 'buy' ? '#0FAF59' : '#E95B4D';
              ctx.save();
              ctx.setLineDash([5, 3]);
              ctx.strokeStyle = tColor;
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(0, ty);
              ctx.lineTo(width, ty);
              ctx.stroke();
              ctx.restore();

              ctx.fillStyle = tColor;
              ctx.beginPath();
              ctx.roundRect(8, ty - 11, 78, 22, 4);
              ctx.fill();
              ctx.fillStyle = '#FFFFFF';
              ctx.font = '700 11px "JetBrains Mono", monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(`${trade.direction === 'buy' ? '▲' : '▼'} $${trade.amount}`, 47, ty);
            });

          // Horizontal Current Price Dashed Line locked 1:1 with livePrice (candle close)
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

          // Glowing current price dot exactly on the live candle close position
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

          // Floating Right-Side Round Price Numbers OVER the chart (candles visible behind them!)
          const rightPillW = width < 500 ? 58 : 66;
          ctx.font = '500 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          for (const g of gridLinesData) {
            // Subtle shadow stroke so price text stays legible even when a candle passes directly behind it
            ctx.strokeStyle = 'rgba(28, 31, 45, 0.85)';
            ctx.lineWidth = 3;
            ctx.strokeText(g.label, width - 8, g.y);
            ctx.fillStyle = '#A8B1C7';
            ctx.fillText(g.label, width - 8, g.y);
          }

          // Countdown Pill "00:43" on current price line
          const timerW = 46;
          const timerX = Math.max(
            width - rightPillW - timerW - 34,
            Math.min(width - rightPillW - timerW - 10, endX - timerW / 2)
          );
          ctx.fillStyle = '#32374A';
          ctx.beginPath();
          ctx.roundRect(timerX, curY - 11, timerW, 22, 5);
          ctx.fill();
          ctx.fillStyle = '#D5DAE7';
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`00:${String(secRemain).padStart(2, '0')}`, timerX + timerW / 2, curY);

          // Right Axis Blue Current Price Pill
          ctx.fillStyle = '#2B99FF';
          ctx.beginPath();
          ctx.roundRect(width - rightPillW - 4, curY - 12, rightPillW, 24, 12);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(livePrice.toFixed(curPair.decimals), width - 4 - rightPillW / 2, curY);

          // Period Low Badge near bottom matching IMG_0166
          const lowBadgeW = 58;
          const lowBadgeX = Math.max(20, (width - rightPillW) * 0.48 - lowBadgeW / 2);
          const lowBadgeY = height - bottomAxisHeight - 28;
          ctx.fillStyle = '#2B3040';
          ctx.beginPath();
          ctx.roundRect(lowBadgeX, lowBadgeY, lowBadgeW, 22, 4);
          ctx.fill();
          ctx.fillStyle = '#9BA3B8';
          ctx.font = '500 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(minPrice.toFixed(curPair.decimals), lowBadgeX + lowBadgeW / 2, lowBadgeY + 11);

          // Interactive Crosshair on Hover
          const hp = hoverPosRef.current;
          if (hp && hp.x < width && hp.y < height - bottomAxisHeight) {
            ctx.save();
            ctx.setLineDash([3, 3]);
            ctx.strokeStyle = 'rgba(155, 163, 184, 0.45)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(hp.x, 0);
            ctx.lineTo(hp.x, height - bottomAxisHeight);
            ctx.moveTo(0, hp.y);
            ctx.lineTo(width, hp.y);
            ctx.stroke();
            ctx.restore();

            const hoverPrice = yToPrice(hp.y);
            ctx.fillStyle = '#3B4256';
            ctx.beginPath();
            ctx.roundRect(width - rightPillW - 4, hp.y - 10, rightPillW, 20, 4);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '500 10px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(hoverPrice.toFixed(curPair.decimals), width - 4 - rightPillW / 2, hp.y);
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    dragLastXRef.current = e.clientX;
    velocityRef.current = 0;
    (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      hoverPosRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    if (isDraggingRef.current) {
      const dx = e.clientX - dragLastXRef.current;
      dragLastXRef.current = e.clientX;
      const slotW = Math.max(4, sizeRef.current.width / visibleCountRef.current);
      const deltaCandles = dx / slotW;
      velocityRef.current = deltaCandles;

      const maxLeftPan = candlesRef.current.length - 1;
      const minRightPan = -(visibleCountRef.current - 1);
      panFloatRef.current = Math.max(
        minRightPan,
        Math.min(maxLeftPan, panFloatRef.current + deltaCandles)
      );
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      const slotW = Math.max(4, sizeRef.current.width / visibleCountRef.current);
      const maxLeftPan = candlesRef.current.length - 1;
      const minRightPan = -(visibleCountRef.current - 1);
      panFloatRef.current = Math.max(
        minRightPan,
        Math.min(maxLeftPan, panFloatRef.current - e.deltaX / slotW)
      );
      return;
    }
    const delta = e.deltaY > 0 ? 4 : -4;
    setVisibleCount((prev) => Math.max(14, Math.min(85, prev + delta)));
  };

  const highPrice = candles.length
    ? Math.max(...candles.slice(-24).map((c) => c.high), currentPrice)
    : currentPrice;

  return (
    <div
      ref={containerRef}
      className="relative flex-1 w-full h-full min-h-[280px] bg-[#1C1F2D] overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          isDraggingRef.current = false;
          hoverPosRef.current = null;
        }}
        onWheel={handleWheel}
        className="block w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Top Overlay Telemetry Row matching IMG_0166 */}
      <div className="pointer-events-none absolute top-2.5 left-14 sm:left-16 flex flex-col gap-0.5 z-10">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#B4BAC9] font-mono-num">
          <span className="w-2 h-2 rounded-full bg-[#0FAF59] inline-block" />
          <span>{clockText}</span>
        </div>
        <div className="pointer-events-auto flex items-center gap-1.5 text-[11px] font-mono-num text-[#9BA3B8]">
          <span>{highPrice.toFixed(pair.decimals)}</span>
          <button
            type="button"
            onClick={() => (onRequireDeposit ? onRequireDeposit() : setInfoOpen(!infoOpen))}
            className="w-4 h-4 rounded-full bg-[#2B99FF] text-white flex items-center justify-center hover:bg-[#4AA8FF] cursor-pointer"
            aria-label="Pair info"
          >
            <Info className="w-2.5 h-2.5 stroke-[3]" />
          </button>
        </div>
      </div>

      {/* Pair Info Popover */}
      {infoOpen && (
        <div className="absolute top-14 left-14 z-30 w-56 bg-[#2B3040] border border-[#3E455B] rounded-lg p-3 shadow-xl text-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-bold text-white">{pair.symbol}</span>
            <button
              type="button"
              onClick={() => setInfoOpen(false)}
              className="text-[#8C94AA] hover:text-white cursor-pointer"
            >
              ×
            </button>
          </div>
          <div className="space-y-1 text-[#9BA3B8]">
            <div className="flex justify-between">
              <span>Profitability</span>
              <span className="text-[#0FAF59] font-semibold">{pair.payout}%</span>
            </div>
            <div className="flex justify-between">
              <span>Timeframe</span>
              <span className="text-white font-mono-num">{timeframe}</span>
            </div>
            <div className="flex justify-between">
              <span>Market Type</span>
              <span className="text-white">{pair.isOtc ? 'OTC Weekend' : 'Interbank'}</span>
            </div>
          </div>
        </div>
      )}

      {/* Left Floating Controls matching IMG_0166 */}
      <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-2.5 z-20">
        {/* "..." Chart Settings Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() => (onRequireDeposit ? onRequireDeposit() : setSettingsOpen(!settingsOpen))}
            className="w-10 h-9 rounded-lg bg-[#2B3040]/95 hover:bg-[#353B4E] border border-white/[0.06] flex items-center justify-center text-white shadow-md cursor-pointer transition-colors"
            aria-label="Chart settings"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {settingsOpen && (
            <div className="absolute left-12 top-0 w-48 bg-[#2B3040] border border-[#3E455B] rounded-xl p-3 shadow-2xl z-40 space-y-3">
              <div>
                <p className="text-[11px] font-semibold text-[#8C94AA] mb-1.5">Chart Type</p>
                <div className="grid grid-cols-3 gap-1">
                  {(['candles', 'area', 'bars'] as ChartType[]).map((ct) => (
                    <button
                      key={ct}
                      type="button"
                      onClick={() => {
                        onChangeChartType(ct);
                        setSettingsOpen(false);
                      }}
                      className={`py-1.5 rounded text-[11px] font-semibold capitalize cursor-pointer ${
                        chartType === ct
                          ? 'bg-[#2B99FF] text-white'
                          : 'bg-[#1F2433] text-[#9BA3B8] hover:text-white'
                      }`}
                    >
                      {ct}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold text-[#8C94AA] mb-1.5">Timeframe</p>
                <div className="grid grid-cols-4 gap-1">
                  {(['5s', '15s', '1m', '5m'] as TimeframeOption[]).map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => {
                        onChangeTimeframe(tf);
                        setSettingsOpen(false);
                      }}
                      className={`py-1.5 rounded text-[11px] font-mono-num font-semibold cursor-pointer ${
                        timeframe === tf
                          ? 'bg-[#2B99FF] text-white'
                          : 'bg-[#1F2433] text-[#9BA3B8] hover:text-white'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Briefcase / Active Trades Button with Badge */}
        <button
          type="button"
          onClick={() => (onRequireDeposit ? onRequireDeposit() : onOpenTradesModal())}
          className="relative w-10 h-9 rounded-lg bg-[#2B3040]/95 hover:bg-[#353B4E] border border-white/[0.06] flex items-center justify-center text-white shadow-md cursor-pointer transition-colors"
          aria-label="Open trades"
        >
          <Briefcase className="w-4 h-4" />
          <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2B99FF] text-[10px] font-bold text-white flex items-center justify-center shadow">
            {activeTrades.filter((t) => t.status === 'active').length}
          </span>
        </button>

        {/* Cropped Mini Tournament Widget ("TRADER OF THE YEAR 2026") matching IMG_0166 */}
        <div className="flex flex-col items-center">
          {!promoCollapsed && (
            <button
              type="button"
              onClick={onOpenTournaments}
              className="w-11 sm:w-12 rounded-t-lg overflow-hidden border border-white/10 shadow-lg hover:brightness-110 transition-all cursor-pointer bg-[#0B1B3B]"
              title="Trader of the Year 2026"
            >
              <img
                src="/assets/cropped/mini_tournament_thumb.png"
                alt="Trader of the Year 2026"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </button>
          )}
          <button
            type="button"
            onClick={() => setPromoCollapsed(!promoCollapsed)}
            className={`w-11 sm:w-12 h-5 bg-[#2B3040]/95 hover:bg-[#353B4E] border border-white/[0.06] flex items-center justify-center text-[#9BA3B8] hover:text-white cursor-pointer transition-colors ${
              promoCollapsed ? 'rounded-lg' : 'rounded-b-lg border-t-0'
            }`}
            aria-label={promoCollapsed ? 'Expand tournament card' : 'Collapse tournament card'}
          >
            {promoCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

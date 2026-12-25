import React from "react";
import { LOTTERY_CONFIG, PRIZES, ROUND_META } from "../constants";

interface HistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  drawnBatches: Record<number, string[]>;
  reviewingPrizeIndex: number | null;
  onSelectPrizeReplay: (prizeIndex: number) => void;
  onOpenOverview: () => void;
  totalWinners: number;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  open,
  onClose,
  drawnBatches,
  reviewingPrizeIndex,
  onSelectPrizeReplay,
  onOpenOverview,
  totalWinners,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ backgroundColor: "rgba(18, 5, 7, 0.7)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[82vh] rounded-2xl border border-[#f0cb78]/45 shadow-[0_24px_80px_rgba(14,3,4,0.72)] flex flex-col overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(44,12,13,0.96) 0%, rgba(28,8,9,0.98) 100%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f0cb78]/25">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#fbe3a6] tracking-[0.08em]">
              已抽名单 · 实景回看
            </h2>
            <p className="text-xs text-[#fff3d6]/68 mt-0.5 tabular-nums">
              点击任意已抽组别，可回看该组获奖名单（已出 {totalWinners} 人）
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-sm font-serif text-[#fff3d6]/85 hover:text-[#fbe3a6] rounded-full cursor-pointer"
          >
            关闭
          </button>
        </div>

        <div className="results-scroll flex-1 overflow-y-auto p-5 space-y-5">
          {ROUND_META.map((meta) => {
            const roundItems = PRIZES.map((prize, idx) => ({ prize, idx })).filter(
              (item) => item.prize.round === meta.round,
            );
            return (
              <section key={meta.round}>
                <h3 className="font-serif text-xs tracking-[0.18em] text-[#f5d380]/90 mb-2.5">
                  第 {meta.round} 轮（{roundItems.length} 组）
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {roundItems.map(({ prize, idx }) => {
                    const batch = drawnBatches[idx] || [];
                    const isDrawn = batch.length > 0;
                    const isActive = reviewingPrizeIndex === idx;
                    return (
                      <button
                        key={prize.id}
                        type="button"
                        disabled={!isDrawn}
                        onClick={() => onSelectPrizeReplay(idx)}
                        className={`text-left rounded-xl border px-3.5 py-3 transition-all ${
                          isDrawn
                            ? "cursor-pointer hover:border-[#f5d380] hover:bg-[#5e1714]/80"
                            : "opacity-45 cursor-not-allowed"
                        } ${
                          isActive
                            ? "border-[#f5d380] bg-[#661a16]/90 shadow-[0_0_0_1px_rgba(245,211,128,0.4)]"
                            : "border-[#f0cb78]/25 bg-[#360e0e]/85"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#ffd985]/85 mb-1 tabular-nums">
                          <span>{prize.stageName}</span>
                          <span>{isDrawn ? `${batch.length} 人` : "未抽取"}</span>
                        </div>
                        <div className="font-serif text-sm font-medium text-[#fff6e6] leading-snug break-words">
                          {prize.name}
                        </div>
                        {isDrawn && (
                          <div className="mt-1.5 text-[11px] text-[#ffe29a]/75">
                            {isActive ? "正在回看" : "回看本组"}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-3.5 border-t border-[#f0cb78]/25">
          <button
            type="button"
            disabled={totalWinners === 0}
            onClick={() => {
              onClose();
              onOpenOverview();
            }}
            className="btn-seal-secondary px-5 py-2 text-xs md:text-sm rounded-lg disabled:opacity-40 cursor-pointer"
          >
            {LOTTERY_CONFIG.appYearDisplay} 总览表格
          </button>
        </div>
      </div>
    </div>
  );
};

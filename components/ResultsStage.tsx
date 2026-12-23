import React, { useState } from "react";
import { Winner } from "../types";
import { LOTTERY_CONFIG, PRIZES } from "../constants";

interface ResultsStageProps {
  winners: Winner[];
  onReplayGroup?: (prizeIndex: number) => void;
}

export const ResultsStage: React.FC<ResultsStageProps> = ({
  winners,
  onReplayGroup,
}) => {
  const [copied, setCopied] = useState(false);

  const winnersByPrize = PRIZES.map((prize) => ({
    ...prize,
    winners: winners.filter((w) => w.prizeId === prize.id).map((w) => w.name),
  }));

  const handleCopyAll = () => {
    const lines: string[] = [
      `${LOTTERY_CONFIG.appTitle} ${LOTTERY_CONFIG.appYearDisplay} 获奖名单`,
      "",
    ];
    for (const g of winnersByPrize) {
      lines.push(`第 ${g.round} 轮 · ${g.name}（${g.winners.length} 人）`);
      lines.push(g.winners.join("  "));
      lines.push("");
    }
    navigator.clipboard
      ?.writeText(lines.join("\n"))
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      })
      .catch(() => {});
  };

  return (
    <div className="stage-fade-in w-full max-w-7xl h-full max-h-[80vh] flex flex-col items-center justify-between py-2 px-2 pointer-events-auto">
      <div className="text-center mb-4 shrink-0">
        <p className="text-xs md:text-sm tracking-[0.22em] text-[#f5d380] mb-1 tabular-nums hero-title-shadow">
          {LOTTERY_CONFIG.appYearDisplay} · 共 {winners.length} 人
        </p>
        <h2
          className="font-serif font-bold text-[#fff8eb] hero-title-shadow tracking-[0.12em]"
          style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)" }}
        >
          三轮八组 · 获奖总览
        </h2>
      </div>

      <div className="results-scroll w-full flex-1 overflow-y-auto pr-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-3">
          {winnersByPrize.map((group, idx) => (
            <div
              key={group.id}
              onClick={() => {
                if (group.winners.length > 0 && onReplayGroup) {
                  onReplayGroup(idx);
                }
              }}
              className={`rounded-xl border border-[#f0cb78]/40 p-4 flex flex-col shadow-[0_10px_28px_rgba(40,6,5,0.45)] ${
                group.winners.length > 0 && onReplayGroup
                  ? "cursor-pointer hover:border-[#f5d380] transition-colors"
                  : ""
              }`}
              style={{
                background:
                  "linear-gradient(160deg, rgba(112,24,20,0.92) 0%, rgba(72,15,12,0.94) 100%)",
              }}
            >
              <div className="pb-2.5 mb-3 border-b border-[#f0cb78]/25 flex items-baseline justify-between gap-2">
                <h3 className="font-serif font-semibold text-base text-[#fbe3a6] whitespace-nowrap truncate">
                  {group.name}
                </h3>
                <span className="text-xs text-[#fff3d6]/75 tabular-nums shrink-0">
                  {group.round}轮{group.stageName} · {group.winners.length}人
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 content-start flex-1">
                {group.winners.length === 0 ? (
                  <span className="text-xs text-[#fff3d6]/45">尚未抽取</span>
                ) : (
                  group.winners.map((name, idx) => (
                    <span
                      key={`${name}-${idx}`}
                      className="text-xs md:text-sm font-serif text-[#fff7e6] px-2 py-0.5 rounded bg-[#f0cb78]/14 border border-[#f0cb78]/22 select-text"
                    >
                      {name}
                    </span>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="shrink-0 mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={handleCopyAll}
          className="btn-seal-primary px-9 py-2.5 text-sm rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? "已复制全部名单" : "复制全部名单"}
        </button>
      </div>
    </div>
  );
};

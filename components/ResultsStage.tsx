import React, { useState } from "react";
import { Winner } from "../types";
import { LOTTERY_CONFIG, PRIZES } from "../constants";
import { canExportResults } from "../utils/resultsExport";

interface ResultsStageProps {
  winners: Winner[];
  onReplayGroup?: (prizeIndex: number) => void;
  onExport: () => boolean;
}

export const ResultsStage: React.FC<ResultsStageProps> = ({
  winners,
  onReplayGroup,
  onExport,
}) => {
  const [copied, setCopied] = useState(false);
  const [exported, setExported] = useState(false);
  const canExport = canExportResults(winners);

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

  const handleExport = () => {
    if (!onExport()) return;
    setExported(true);
    window.setTimeout(() => setExported(false), 2200);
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
              <div className="pb-2.5 mb-3 border-b border-[#f0cb78]/25">
                <h3 className="font-serif font-semibold text-base text-[#fbe3a6] leading-snug break-words">
                  {group.name}
                </h3>
                <p className="mt-1 text-xs text-[#fff3d6]/75 tabular-nums">
                  第{group.round}轮 · {group.stageName} · {group.winners.length}人
                </p>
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

      <div className="shrink-0 mt-4 flex flex-col items-center gap-2">
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {canExport && (
            <button
              type="button"
              onClick={handleExport}
              className="btn-seal-primary px-8 py-2.5 text-sm rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              {exported ? "已开始下载" : "下载结果表（TXT）"}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyAll}
            className="btn-seal-primary px-9 py-2.5 text-sm rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? "已复制全部名单" : "复制全部名单"}
          </button>
        </div>
        <p
          aria-live="polite"
          className={`min-h-7 rounded-full border border-[#f0cb78]/30 bg-[#320907]/85 px-4 py-1 text-xs md:text-sm text-[#ffe2a0] hero-title-shadow ${exported ? "" : "invisible"}`}
        >
          结果表已保存到本地下载目录
        </p>
      </div>
    </div>
  );
};

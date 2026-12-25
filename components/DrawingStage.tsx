import React from "react";
import { PrizeCategory } from "../types";

interface DrawingStageProps {
  currentPrize: PrizeCategory;
  remainingCount: number;
  status: "idle" | "charging" | "flying";
  onStartDraw: () => void;
}

export const DrawingStage: React.FC<DrawingStageProps> = ({
  currentPrize,
  remainingCount,
  status,
  onStartDraw,
}) => {
  const actualCount = Math.min(currentPrize.count, remainingCount);
  const groupLabel = currentPrize.stageName;
  const isLongPrizeName = currentPrize.name.length > 9;

  return (
    <div className="w-full h-full flex flex-col items-center justify-between py-1 pointer-events-none">
      {/* Compact high-contrast lacquer header lifted cleanly above the courtyard center */}
      <div className="stage-fade-in lacquer-plaque rounded-2xl text-center max-w-2xl px-7 py-3 mt-0">
        <div className="flex items-center justify-center gap-3 text-xs md:text-sm tracking-[0.2em] text-[#ffd985] mb-1 tabular-nums hero-title-shadow">
          <span>第 {currentPrize.round} 轮</span>
          <span aria-hidden="true">·</span>
          <span>{groupLabel}</span>
          <span aria-hidden="true">·</span>
          <span>抽取 {actualCount} 人</span>
        </div>

        <h2
          className="font-serif font-bold text-[#fffaf0] hero-title-shadow tracking-[0.12em] mb-1 break-words"
          style={{
            fontSize: isLongPrizeName
              ? "clamp(1.35rem, 2.8vw, 2.35rem)"
              : "clamp(1.7rem, 3.4vw, 2.9rem)",
            lineHeight: 1.18,
            letterSpacing: isLongPrizeName ? "0.06em" : undefined,
            textWrap: "balance",
          }}
        >
          {currentPrize.name}
        </h2>

        <p className="text-xs md:text-sm text-[#fff0cd] font-serif tracking-wide hero-title-shadow">
          {currentPrize.description}
        </p>
      </div>

      {/* Central viewport remains 100% open for the courtyard & 3D flying red-gold plaques */}
      <div className="flex-1" />

      <div className="mb-14 pointer-events-auto">
        {status === "idle" && (
          <button
            type="button"
            onClick={onStartDraw}
            disabled={actualCount === 0}
            className="btn-seal-primary px-12 py-3.5 text-base md:text-lg rounded-lg disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d380]"
          >
            {actualCount === 0 ? "名单已全部抽完" : "开启抽取"}
          </button>
        )}

        {status === "charging" && (
          <p className="lacquer-plaque px-6 py-2 rounded-full text-sm md:text-base tracking-[0.26em] text-[#ffe29a] font-serif hero-title-shadow">
            瑞气凝聚，敬请期待
          </p>
        )}

        {status === "flying" && (
          <p className="lacquer-plaque px-6 py-2 rounded-full text-sm md:text-base tracking-[0.22em] text-[#ffe29a] font-serif hero-title-shadow">
            吉名飞呈中…
          </p>
        )}
      </div>
    </div>
  );
};

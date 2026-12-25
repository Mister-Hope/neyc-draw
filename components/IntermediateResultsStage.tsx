import React, { useState } from "react";
import { PrizeCategory } from "../types";

interface IntermediateResultsStageProps {
  prize: PrizeCategory;
  winners: string[];
  onNext?: () => void;
  isLast?: boolean;
  isNextNewRound?: boolean;
  nextStageName?: string;
  reviewMode?: boolean;
  onExitReview?: () => void;
  onPrevReviewed?: () => void;
  onNextReviewed?: () => void;
  hasPrevReviewed?: boolean;
  hasNextReviewed?: boolean;
}

/**
 * SINGLE-REVEAL HUD:
 * The glare-free 3D red-and-gold 回纹 name plaques stay settled steadily right in the
 * center of the viewport so the host can read them aloud immediately with ZERO
 * duplicate/overlapping 2D re-animation!
 */
export const IntermediateResultsStage: React.FC<IntermediateResultsStageProps> = ({
  prize,
  winners,
  onNext,
  isLast = false,
  isNextNewRound = false,
  nextStageName,
  reviewMode = false,
  onExitReview,
  onPrevReviewed,
  onNextReviewed,
  hasPrevReviewed = false,
  hasNextReviewed = false,
}) => {
  const [copied, setCopied] = useState(false);
  const isLongPrizeName = prize.name.length > 9;

  const nextLabel = isLast
    ? "礼成祝福"
    : isNextNewRound
      ? `进入第 ${prize.round + 1} 轮`
      : `继续本轮${nextStageName || "下一组"}`;

  const handleCopyBatch = () => {
    const content = `第 ${prize.round} 轮 · ${prize.name}（${winners.length} 人）\n${winners.join("  ")}`;
    navigator.clipboard
      ?.writeText(content)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => {});
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between py-1 pointer-events-none">
      {/* Compact high-contrast lacquer header keeping settled 3D curved-arc plaques 100% unobstructed */}
      <div className="stage-fade-in lacquer-plaque rounded-2xl text-center max-w-2xl px-7 py-2.5 mt-0">
        <div className="flex items-center justify-center gap-3 text-xs md:text-sm tracking-[0.2em] text-[#ffd985] mb-0.5 tabular-nums hero-title-shadow">
          {reviewMode && <span>回看</span>}
          {reviewMode && <span aria-hidden="true">·</span>}
          <span>第 {prize.round} 轮</span>
          <span aria-hidden="true">·</span>
          <span>{prize.stageName}</span>
          <span aria-hidden="true">·</span>
          <span>共 {winners.length} 人</span>
        </div>

        <h2
          className="font-serif font-bold text-[#fffaf0] hero-title-shadow tracking-[0.12em] break-words"
          style={{
            fontSize: isLongPrizeName
              ? "clamp(1.35rem, 2.9vw, 2.4rem)"
              : "clamp(1.55rem, 3.2vw, 2.7rem)",
            lineHeight: 1.18,
            letterSpacing: isLongPrizeName ? "0.06em" : undefined,
            textWrap: "balance",
          }}
        >
          {prize.name}
        </h2>

        <p className="mt-0.5 font-serif text-xs md:text-sm tracking-[0.3em] text-[#ffe6aa]/90 hero-title-shadow">
          获奖名单
        </p>
      </div>

      {/* Completely unobstructed center displaying the settled glare-free 3D cards directly */}
      <div className="flex-1" />

      <div className="mb-14 flex flex-wrap items-center justify-center gap-3 md:gap-4 pointer-events-auto">
        {reviewMode ? (
          <>
            <button
              type="button"
              disabled={!hasPrevReviewed}
              onClick={onPrevReviewed}
              className="btn-seal-secondary px-5 py-2.5 text-sm rounded-lg disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
            >
              上一组
            </button>

            <button
              type="button"
              onClick={onExitReview}
              className="btn-seal-primary px-9 py-2.5 text-base rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              返回当前
            </button>

            <button
              type="button"
              disabled={!hasNextReviewed}
              onClick={onNextReviewed}
              className="btn-seal-secondary px-5 py-2.5 text-sm rounded-lg disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
            >
              下一组
            </button>

            <button
              type="button"
              onClick={handleCopyBatch}
              className="btn-seal-secondary px-5 py-2.5 text-sm rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? "已复制" : "复制本组"}
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onNext}
              className="btn-seal-primary px-11 py-3 text-base rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d380]"
            >
              {nextLabel}
            </button>

            <button
              type="button"
              onClick={handleCopyBatch}
              className="btn-seal-secondary px-5 py-3 text-sm rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? "已复制" : "复制本组"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

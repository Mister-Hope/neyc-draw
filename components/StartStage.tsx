import React from "react";
import { LOTTERY_CONFIG } from "../constants";

interface StartStageProps {
  hasSavedSession: boolean;
  onStart: () => void;
  onResume: () => void;
  onRequestReset: () => void;
}

export const StartStage: React.FC<StartStageProps> = ({
  hasSavedSession,
  onStart,
  onResume,
  onRequestReset,
}) => {
  const handleStart = () => {
    const docEl = document.documentElement;
    if (docEl.requestFullscreen) {
      docEl.requestFullscreen().catch(() => {});
    }
    onStart();
  };

  const handleResume = () => {
    const docEl = document.documentElement;
    if (docEl.requestFullscreen) {
      docEl.requestFullscreen().catch(() => {});
    }
    onResume();
  };

  return (
    <div className="stage-fade-in flex flex-col items-center justify-center text-center max-w-4xl px-4 pointer-events-auto">
      <div className="flex items-center gap-3 mb-3">
        <span className="gold-rule h-px w-10" />
        <span className="font-serif text-base md:text-xl tracking-[0.32em] text-[#f5d380] hero-title-shadow tabular-nums">
          {LOTTERY_CONFIG.appYearDisplay}
        </span>
        <span className="gold-rule h-px w-10" />
      </div>

      <h1
        className="font-serif font-bold text-[#fff8eb] hero-title-shadow tracking-[0.12em] mb-4"
        style={{
          fontSize: "clamp(2.4rem, 5.8vw, 5rem)",
          lineHeight: 1.15,
          textWrap: "balance",
        }}
      >
        {LOTTERY_CONFIG.appTitle}
      </h1>

      <p className="text-base md:text-lg text-[#fde6b5] font-serif tracking-[0.18em] mb-10 hero-title-shadow">
        {LOTTERY_CONFIG.startQuote}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-5">
        {hasSavedSession ? (
          <>
            <button
              type="button"
              onClick={handleResume}
              className="btn-seal-primary px-12 py-4 text-lg md:text-xl rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d380]"
            >
              继续上次进度
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              className="btn-seal-secondary px-8 py-4 text-sm md:text-base rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              重置抽奖
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleStart}
            className="btn-seal-primary px-12 py-4 text-lg md:text-xl rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d380]"
          >
            启门迎新
          </button>
        )}
      </div>
    </div>
  );
};

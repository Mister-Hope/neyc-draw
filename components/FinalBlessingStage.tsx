import React, { useState } from "react";
import { LOTTERY_CONFIG } from "../constants";

interface FinalBlessingStageProps {
  totalWinners: number;
  onReview: () => void;
  onExport: () => boolean;
}

export const FinalBlessingStage: React.FC<FinalBlessingStageProps> = ({
  totalWinners,
  onReview,
  onExport,
}) => {
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    if (!onExport()) return;
    setExported(true);
    window.setTimeout(() => setExported(false), 2200);
  };

  return (
    <div className="stage-fade-in flex flex-col items-center justify-center text-center max-w-3xl px-6 pointer-events-auto">
      <div className="lacquer-plaque rounded-2xl px-8 md:px-14 py-9 md:py-11 flex flex-col items-center mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="gold-rule h-px w-10" />
          <span className="font-serif text-base md:text-lg tracking-[0.28em] text-[#ffd985] hero-title-shadow tabular-nums">
            {LOTTERY_CONFIG.appYearDisplay}
          </span>
          <span className="gold-rule h-px w-10" />
        </div>

        <h1
          className="font-serif font-bold text-[#fffaf0] hero-title-shadow tracking-[0.12em] mb-4"
          style={{
            fontSize: "clamp(2.2rem, 4.8vw, 4.1rem)",
            lineHeight: 1.15,
            textWrap: "balance",
          }}
        >
          {LOTTERY_CONFIG.finalHeadline}
        </h1>

        <div className="gold-rule h-px w-48 mb-5" />

        <p className="text-base md:text-xl text-[#fff3d4] font-serif leading-relaxed max-w-2xl mb-4 hero-title-shadow">
          {LOTTERY_CONFIG.finalBlessing}
        </p>

        <p className="text-xs md:text-sm text-[#ffd985] tabular-nums hero-title-shadow">
          三轮八组礼遇已全部揭晓 · 共祝贺 {totalWinners} 位师生员工
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-5">
        <button
          type="button"
          onClick={handleExport}
          className="btn-seal-secondary px-9 py-3.5 text-base rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          {exported ? "已开始下载" : "下载结果表（TXT）"}
        </button>
        <button
          type="button"
          onClick={onReview}
          className="btn-seal-primary px-11 py-3.5 text-base rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          查看全部名单
        </button>
      </div>
      <p
        aria-live="polite"
        className={`mt-3 min-h-7 rounded-full border border-[#f0cb78]/30 bg-[#320907]/85 px-4 py-1 text-xs md:text-sm text-[#ffe2a0] hero-title-shadow ${exported ? "" : "invisible"}`}
      >
        结果表已保存到本地下载目录
      </p>
    </div>
  );
};

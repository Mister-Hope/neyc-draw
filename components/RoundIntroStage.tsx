import React from "react";
import { ROUND_META } from "../constants";

interface RoundIntroStageProps {
  round: number;
  stageName: string;
  prizeName: string;
  onContinue: () => void;
}

export const RoundIntroStage: React.FC<RoundIntroStageProps> = ({
  round,
  stageName,
  prizeName,
  onContinue,
}) => {
  const meta = ROUND_META.find((m) => m.round === round) || ROUND_META[0];

  return (
    <div className="stage-fade-in flex flex-col items-center justify-center text-center max-w-2xl px-6 pointer-events-auto">
      <div className="lacquer-plaque rounded-2xl px-8 md:px-14 py-9 md:py-11 flex flex-col items-center mb-8">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs md:text-sm tracking-[0.22em] text-[#ffd985] mb-3.5 hero-title-shadow">
          <span>第 {round} 轮</span>
          <span aria-hidden="true">·</span>
          <span>{stageName}</span>
        </div>

        <h1
          className="font-serif font-bold text-[#fffaf0] hero-title-shadow tracking-[0.12em] mb-4"
          style={{
            fontSize: "clamp(2.1rem, 4.8vw, 4rem)",
            lineHeight: 1.15,
            textWrap: "balance",
          }}
        >
          {meta.title}
        </h1>

        <div className="gold-rule h-px w-44 mb-4" />

        <p className="text-base md:text-lg text-[#fff2d2] font-serif tracking-wide max-w-xl leading-relaxed hero-title-shadow">
          {meta.motto}
        </p>

        <div className="mt-4 max-w-full flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[#f0cb78]/35 bg-[#3a0c0a]/55 px-5 py-2 hero-title-shadow">
          <span className="text-xs md:text-sm font-serif tracking-[0.16em] text-[#ffdf99]/90 whitespace-nowrap">
            本轮{stageName}奖品
          </span>
          <span aria-hidden="true" className="text-[#ffdf99]/65">
            ·
          </span>
          <strong className="font-serif text-base md:text-xl font-semibold tracking-wide text-[#fffaf0] break-words">
            {prizeName}
          </strong>
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="btn-seal-primary px-11 py-3.5 text-base md:text-lg rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d380]"
      >
        进入本轮
      </button>
    </div>
  );
};

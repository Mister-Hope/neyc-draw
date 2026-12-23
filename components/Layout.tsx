import React, { useEffect, useState } from "react";
import { LOTTERY_CONFIG, PRIZES } from "../constants";

interface LayoutProps {
  children: React.ReactNode;
  headerRight?: React.ReactNode;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
  onOpenConfig?: () => void;
  onOpenHistory?: () => void;
  activePrizeIndex?: number;
  showProgress?: boolean;
  showHistoryTrigger?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  headerRight,
  soundEnabled = true,
  onToggleSound,
  onOpenConfig,
  onOpenHistory,
  activePrizeIndex = 0,
  showProgress = false,
  showHistoryTrigger = true,
}) => {
  const [hoveredCorner, setHoveredCorner] = useState<"left" | "right" | null>(null);

  useEffect(() => {
    if (!showHistoryTrigger) {
      setHoveredCorner(null);
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      const h = window.innerHeight || 1;
      const w = window.innerWidth || 1;
      const nearBottom = e.clientY >= h - 120;
      if (nearBottom && e.clientX <= 240) {
        setHoveredCorner("left");
      } else if (nearBottom && e.clientX >= w - 240) {
        setHoveredCorner("right");
      } else {
        setHoveredCorner(null);
      }
    };

    const onPointerLeave = () => setHoveredCorner(null);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [showHistoryTrigger]);

  return (
    <div className="relative z-10 w-full h-full flex flex-col justify-between pointer-events-none select-none">
      {/* Subtle top atmospheric scrim */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-28 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(24,8,12,0.7) 0%, rgba(24,8,12,0.2) 60%, rgba(24,8,12,0) 100%)",
        }}
      />

      {/* Minimal single-row header: title + compact stage context + top-right icon controls */}
      <header className="relative z-20 flex items-center justify-between gap-4 px-6 md:px-10 py-5">
        <div className="flex items-baseline gap-3 whitespace-nowrap shrink-0">
          <span className="font-serif text-xl md:text-2xl font-bold tracking-[0.14em] text-[#fbe3a6] hero-title-shadow">
            {LOTTERY_CONFIG.appTitle}
          </span>
          <span className="font-serif text-lg md:text-xl font-semibold text-[#f6d687] tracking-[0.12em] hero-title-shadow tabular-nums">
            {LOTTERY_CONFIG.appYearDisplay}
          </span>
        </div>

        <div className="flex items-center gap-3 md:gap-4 text-xs md:text-sm text-[#fff6e6]/90 whitespace-nowrap shrink-0 tabular-nums pointer-events-auto">
          {headerRight}

          {onOpenConfig && (
            <button
              type="button"
              onClick={onOpenConfig}
              aria-label="名单配置"
              title="名单配置"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#fbe3a6]/80 hover:text-[#fff6dc] hover:bg-[#5e1a18]/65 border border-transparent hover:border-[#f0cb78]/40 transition-colors cursor-pointer"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>
          )}

          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? "关闭音效" : "开启音效"}
              title={soundEnabled ? "关闭音效" : "开启音效"}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#fbe3a6]/90 hover:text-[#fff6dc] hover:bg-[#5e1a18]/65 border border-[#f0cb78]/28 hover:border-[#f0cb78]/55 transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              )}
            </button>
          )}
        </div>
      </header>

      {/* Main unobstructed viewport */}
      <main className="relative z-10 flex-1 w-full flex flex-col items-center justify-center px-4 md:px-8 overflow-hidden">
        {children}
      </main>

      {/* Ultra-subtle bottom edge gradient scrim */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background:
            "linear-gradient(0deg, rgba(24,8,12,0.68) 0%, rgba(24,8,12,0.18) 60%, rgba(24,8,12,0) 100%)",
        }}
      />

      {/* Minimal progress bar only during active draw rounds (NO persistent bottom dock/text!) */}
      <footer className="relative z-20 flex flex-col items-center pb-4 px-4 pointer-events-none">
        {showProgress && (
          <div aria-label="抽奖进度" className="flex items-center gap-2">
            {PRIZES.map((p, idx) => {
              const isCurrent = idx === activePrizeIndex;
              const isDone = idx < activePrizeIndex;
              return (
                <span
                  key={p.id}
                  title={`第${p.round}轮 ${p.stageName} · ${p.name}`}
                  className="block transition-all duration-300 rounded-full"
                  style={{
                    width: isCurrent ? 26 : 12,
                    height: 2.5,
                    backgroundColor: isCurrent
                      ? "#f5d380"
                      : isDone
                        ? "rgba(240,203,120,0.68)"
                        : "rgba(255,246,230,0.28)",
                  }}
                />
              );
            })}
          </div>
        )}
      </footer>

      {/* Corner edge-hover triggers: ONLY reveal "查看已抽名单" when pointer nears bottom-left or bottom-right */}
      {showHistoryTrigger && onOpenHistory && (
        <>
          <div
            className="fixed bottom-5 left-6 z-30 transition-all duration-250"
            style={{
              opacity: hoveredCorner === "left" ? 1 : 0,
              transform: hoveredCorner === "left" ? "translateY(0)" : "translateY(8px)",
              pointerEvents: hoveredCorner === "left" ? "auto" : "none",
            }}
          >
            <button
              type="button"
              onClick={onOpenHistory}
              className="lacquer-plaque px-4 py-2 rounded-full text-xs md:text-sm font-serif text-[#ffe3a3] hover:text-white tracking-[0.08em] cursor-pointer whitespace-nowrap"
            >
              查看已抽名单
            </button>
          </div>

          <div
            className="fixed bottom-5 right-6 z-30 transition-all duration-250"
            style={{
              opacity: hoveredCorner === "right" ? 1 : 0,
              transform: hoveredCorner === "right" ? "translateY(0)" : "translateY(8px)",
              pointerEvents: hoveredCorner === "right" ? "auto" : "none",
            }}
          >
            <button
              type="button"
              onClick={onOpenHistory}
              className="lacquer-plaque px-4 py-2 rounded-full text-xs md:text-sm font-serif text-[#ffe3a3] hover:text-white tracking-[0.08em] cursor-pointer whitespace-nowrap"
            >
              查看已抽名单
            </button>
          </div>
        </>
      )}
    </div>
  );
};

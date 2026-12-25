import React, { useState, useEffect } from "react";
import {
  LOTTERY_CONFIG,
  PRIZES,
  TOTAL_PRIZE_SLOTS,
  parseMemberList,
} from "../constants";

interface ConfigDrawerProps {
  open: boolean;
  onClose: () => void;
  currentMembers: string[];
  hasSavedSession?: boolean;
  onSaveMembers: (nextMembers: string[]) => void;
  onResetDefaultMembers: () => void;
  onRequestReset?: () => void;
}

export const ConfigDrawer: React.FC<ConfigDrawerProps> = ({
  open,
  onClose,
  currentMembers,
  hasSavedSession = false,
  onSaveMembers,
  onResetDefaultMembers,
  onRequestReset,
}) => {
  const [text, setText] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setText(currentMembers.join(" "));
      setSavedNotice(false);
    }
  }, [open, currentMembers]);

  if (!open) return null;

  const parsedPreview = parseMemberList(text);
  const diff = parsedPreview.length - TOTAL_PRIZE_SLOTS;

  const handleSave = () => {
    if (parsedPreview.length === 0) return;
    onSaveMembers(parsedPreview);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(42, 8, 6, 0.72)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[86vh] rounded-2xl border border-[#f0cb78]/45 shadow-[0_24px_80px_rgba(32,4,4,0.65)] flex flex-col overflow-hidden"
        style={{ backgroundColor: "#541310" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f0cb78]/25">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#fbe3a6]">
              {LOTTERY_CONFIG.appYearDisplay} · 名单与轮次配置
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-sm font-serif text-[#fff3d6]/85 hover:text-[#fbe3a6] rounded-full cursor-pointer"
          >
            关闭
          </button>
        </div>

        <div className="results-scroll flex-1 overflow-y-auto p-6 space-y-6">
          <section>
            <div className="flex items-baseline justify-between mb-3">
              <h3 className="text-sm font-serif font-medium text-[#fbe3a6]">
                三轮八组抽奖结构（3-3-2）
              </h3>
              <span className="text-xs text-[#fff3d6]/72 tabular-nums">
                共 {PRIZES.length} 次 · 计划名额 {TOTAL_PRIZE_SLOTS} 人
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {PRIZES.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between px-3.5 py-2 rounded-lg border border-[#f0cb78]/22 text-[#fff6e6]/90"
                  style={{ backgroundColor: "rgba(88, 20, 16, 0.72)" }}
                >
                  <span className="min-w-0 break-words leading-relaxed">
                    第{p.round}轮 · {p.stageName} ·{" "}
                    <strong className="font-serif font-medium text-[#fbe3a6]">{p.name}</strong>
                  </span>
                  <span className="text-[#fff3d6]/70 tabular-nums shrink-0 ml-2 whitespace-nowrap">
                    {p.count} 人
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-baseline justify-between mb-2">
              <label
                htmlFor="member-textarea"
                className="text-sm font-serif font-medium text-[#fbe3a6]"
              >
                参与名单（自动去重）
              </label>
              <span className="text-xs tabular-nums text-[#fff3d6]/85">
                已识别 {parsedPreview.length} 人
                {diff === 0
                  ? "（与总名额一致）"
                  : diff > 0
                    ? `（比名额多 ${diff} 人）`
                    : `（比名额少 ${Math.abs(diff)} 人）`}
              </span>
            </div>
            <textarea
              id="member-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
              className="w-full rounded-xl border border-[#f0cb78]/35 p-3.5 text-sm leading-relaxed text-[#fff6e6] focus:outline-none focus:border-[#f5d380] results-scroll"
              style={{ backgroundColor: "#3d0d0b" }}
              placeholder="粘贴名单，支持空格、换行或中英文逗号分隔…"
            />
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-[#f0cb78]/25">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onResetDefaultMembers}
              className="px-3.5 py-2 text-xs md:text-sm font-serif text-[#fff3d6]/80 hover:text-[#fbe3a6] rounded-full cursor-pointer"
            >
              恢复默认名单
            </button>

            {hasSavedSession && onRequestReset && (
              <button
                type="button"
                onClick={onRequestReset}
                className="px-3.5 py-2 text-xs md:text-sm font-serif text-[#ffada6] hover:text-[#ffd6d2] rounded-full cursor-pointer"
              >
                重置抽奖进度
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="text-xs text-[#f5d380]">已更新名单并重置进度</span>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={parsedPreview.length === 0}
              className="btn-seal-primary px-6 py-2 text-sm rounded-lg disabled:opacity-40 cursor-pointer"
            >
              保存并应用名单
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

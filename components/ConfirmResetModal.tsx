import React from "react";

interface ConfirmResetModalProps {
  open: boolean;
  title?: string;
  description?: string;
  confirmLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmResetModal: React.FC<ConfirmResetModalProps> = ({
  open,
  title = "确认重置抽奖？",
  description = "重置后将清空当前已保存的全部抽奖进度与获奖名单，此操作无法撤销。",
  confirmLabel = "确认重置",
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(16, 4, 6, 0.78)" }}
      onClick={onCancel}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-reset-title"
        className="w-full max-w-md rounded-2xl border border-[#f0cb78]/50 p-6 md:p-7 shadow-[0_24px_80px_rgba(10,2,3,0.82)] text-center"
        style={{
          background:
            "linear-gradient(180deg, rgba(48,13,14,0.98) 0%, rgba(28,8,9,0.99) 100%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3
          id="confirm-reset-title"
          className="font-serif text-xl font-bold text-[#fbe3a6] tracking-[0.08em] mb-3"
        >
          {title}
        </h3>
        <p className="text-sm text-[#fff3d6]/85 leading-relaxed mb-7">
          {description}
        </p>

        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="btn-seal-secondary px-6 py-2.5 text-sm rounded-lg cursor-pointer whitespace-nowrap"
          >
            取消
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-6 py-2.5 text-sm font-serif font-medium rounded-lg text-[#fffaf0] bg-[#a3201b] hover:bg-[#be2822] border border-[#f0cb78]/45 transition-colors cursor-pointer whitespace-nowrap"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

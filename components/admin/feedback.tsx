"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/* Shared admin feedback: toast messages, a confirmation modal and a button that shows a spinner while busy.
 * Wrap the admin panel in <ToastProvider>; then use useToast() for messages. */

type ToastKind = "success" | "error" | "info";
type Toast = { id: number; kind: ToastKind; text: string };

type ToastApi = {
  success: (text: string) => void;
  error: (text: string) => void;
  info: (text: string) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const push = useCallback((kind: ToastKind, text: string) => {
    const id = nextId.current++;
    setToasts((list) => [...list, { id, kind, text }]);
    // Errors stay a little longer so they can be read.
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), kind === "error" ? 6000 : 3500);
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      success: (text) => push("success", text),
      error: (text) => push("error", text),
      info: (text) => push("info", text),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div aria-live="polite" style={{ fontFamily: "var(--f-dmsans), sans-serif" }} className="pointer-events-none fixed bottom-6 right-6 z-[100] flex w-[min(380px,calc(100vw-48px))] flex-col gap-3">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onClose={() => setToasts((list) => list.filter((x) => x.id !== t.id))} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  const styles: Record<ToastKind, { bar: string; icon: string }> = {
    success: { bar: "bg-[#1f7a4d]", icon: "✓" },
    error: { bar: "bg-[#b42318]", icon: "!" },
    info: { bar: "bg-[#5B4FD6]", icon: "i" },
  };
  const s = styles[toast.kind];
  return (
    <div
      role={toast.kind === "error" ? "alert" : "status"}
      className="pointer-events-auto flex items-start gap-3 overflow-hidden rounded-[16px] border border-[#e5e1f5] bg-white py-3.5 pl-4 pr-3 shadow-[0_18px_40px_-20px_rgba(29,26,46,0.45)]"
    >
      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-white ${s.bar}`} aria-hidden="true">
        {s.icon}
      </span>
      <p className="min-w-0 flex-1 text-[15px] leading-snug text-[#1d1a2e]">{toast.text}</p>
      <button type="button" onClick={onClose} aria-label="Dismiss message" className="shrink-0 rounded-full px-2 text-[18px] leading-none text-[#7a7790] hover:text-[#1d1a2e]">
        ×
      </button>
    </div>
  );
}

export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast must be used inside <ToastProvider>");
  return api;
}

export function Spinner({ className = "" }: { className?: string }) {
  return (
    <svg className={`inline-block h-4 w-4 animate-spin ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// Button that shows a spinner and busyLabel while busy, and cannot be clicked twice.
export function LoadingButton({
  busy,
  busyLabel,
  disabled,
  className = "",
  children,
  type = "button",
  onClick,
}: {
  busy: boolean;
  busyLabel?: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  return (
    <button type={type} onClick={onClick} disabled={busy || disabled} aria-busy={busy || undefined} className={`inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}>
      {busy && <Spinner />}
      {busy ? busyLabel ?? children : children}
    </button>
  );
}

// Confirmation modal for destructive actions. Escape and Cancel close it; it stays open while busy.
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  busy,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  busy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, busy, onCancel]);

  if (!open) return null;
  return (
    <div style={{ fontFamily: "var(--f-dmsans), sans-serif" }} className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1d1a2e]/45 px-6" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onCancel(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message" className="w-full max-w-[440px] rounded-[20px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(29,26,46,0.6)]">
        <h2 id="confirm-title" className="text-[20px] font-extrabold text-[#1d1a2e]" style={{ fontFamily: "var(--f-manrope), sans-serif" }}>{title}</h2>
        <p id="confirm-message" className="mt-3 text-[15px] leading-relaxed text-[#4d4a63]">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancel} disabled={busy} autoFocus className="rounded-full border border-[#e5e1f5] px-5 py-2.5 text-[15px] font-semibold text-[#4d4a63] hover:border-[#5B4FD6] disabled:opacity-60">
            Cancel
          </button>
          <LoadingButton
            busy={busy}
            busyLabel="Deleting..."
            onClick={onConfirm}
            className="rounded-full bg-[#b42318] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#9a1c13]"
          >
            {confirmLabel}
          </LoadingButton>
        </div>
      </div>
    </div>
  );
}

// Forms keep their status as { kind, text }; this sends it to a toast. Pass null to do nothing.
export function useNotifier(): (m: { kind: "ok" | "error"; text: string } | null) => void {
  const toast = useToast();
  return useCallback(
    (m) => {
      if (!m) return;
      if (m.kind === "ok") toast.success(m.text);
      else toast.error(m.text);
    },
    [toast],
  );
}

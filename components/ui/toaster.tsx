"use client";

import { useToast, type ToastVariant } from "@/lib/toast-context";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, AlertTriangle, XCircle, Info } from "lucide-react";

const variantStyles: Record<ToastVariant, string> = {
  default: "bg-white border-slate-200 text-slate-900 shadow-lg shadow-slate-900/5",
  success: "bg-emerald-50 border-emerald-200 text-emerald-900 shadow-lg shadow-emerald-900/5",
  error: "bg-red-50 border-red-200 text-red-900 shadow-lg shadow-red-900/5",
  warning: "bg-amber-50 border-amber-200 text-amber-900 shadow-lg shadow-amber-900/5",
};

const variantIcons: Record<ToastVariant, typeof Info> = {
  default: Info,
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
};

const iconColors: Record<ToastVariant, string> = {
  default: "text-primary",
  success: "text-emerald-500",
  error: "text-red-500",
  warning: "text-amber-500",
};

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col-reverse gap-3 pointer-events-none"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon = variantIcons[toast.variant];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`pointer-events-auto flex items-center gap-3 rounded-2xl border px-5 py-4 min-w-[320px] max-w-[440px] ${variantStyles[toast.variant]}`}
              role="status"
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${iconColors[toast.variant]}`}
                aria-hidden="true"
              />
              <p className="flex-1 text-sm font-bold leading-snug">{toast.message}</p>
              <button
                onClick={() => dismiss(toast.id)}
                className="shrink-0 rounded-lg p-1 hover:bg-black/5 transition-colors cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4 opacity-50" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

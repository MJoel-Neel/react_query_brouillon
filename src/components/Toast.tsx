import { useCallback, useState, type ReactNode } from "react";
import { ToastContext, type ToastKind } from "./ToastContext";

interface ToastItem {
  id: number;
  message: string;
  kind: ToastKind;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback(
    (message: string, kind: ToastKind = "info") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, kind }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3000);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toast toast-end z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`alert shadow-lg ${
              t.kind === "success"
                ? "alert-success"
                : t.kind === "error"
                ? "alert-error"
                : "alert-info"
            }`}
          >
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
import React, { createContext, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
type Toast = { id: number; message: string };
const ToastContext = createContext<{ show: (message: string) => void } | null>(null);
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const show = (message: string) => {
    const id = Date.now();
    setToasts(ts => [...ts, { id, message }]);
    setTimeout(() => setToasts(ts => ts.filter(t => t.id !== id)), 2000);
  };
  return <ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed top-4 right-4 z-[60] space-y-2">
        <AnimatePresence>
          {toasts.map(t => <motion.div key={t.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="bg-black text-white px-4 py-2 rounded shadow">
              {t.message}
            </motion.div>)}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>;
}
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

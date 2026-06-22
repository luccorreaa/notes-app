import { AnimatePresence, motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';

export function ToastContainer() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 items-end">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
            transition={{ duration: 0.2 }}
            className="flex items-start gap-3 bg-zinc-900 border border-zinc-800 border-l-2 border-l-red-500 rounded-lg px-4 py-3 shadow-xl max-w-xs"
          >
            <p className="text-sm text-zinc-200 flex-1">{toast.message}</p>
            <button
              onClick={() => dismiss(toast.id)}
              className="text-zinc-600 hover:text-zinc-300 transition-colors leading-none mt-0.5 shrink-0"
            >
              ×
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

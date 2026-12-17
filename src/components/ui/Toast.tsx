import { useEffect } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { toast as toastMotion, TOAST_MS } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { hideToast, useToast } from '@/store/toast';

/** Shows whatever showToast() was last given. AppFrame has the only one. */
export function Toast({ aboveTabBar }: { aboveTabBar: boolean }) {
  const toast = useToast((s) => s.toast);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(hideToast, TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    // Always in the page, so screen readers notice when a message appears in it
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'pointer-events-none absolute inset-x-4 z-50 grid',
        aboveTabBar ? 'bottom-[calc(100px+env(safe-area-inset-bottom))]' : 'bottom-[calc(30px+env(safe-area-inset-bottom))]'
      )}
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            variants={toastMotion}
            initial="hidden"
            animate="show"
            exit="exit"
            className="flex items-center gap-2.5 self-end rounded-[20px] bg-teal px-4 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgb(19_133_127/.8)] [grid-area:1/1]"
          >
            <Check aria-hidden size={18} className="shrink-0" />
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

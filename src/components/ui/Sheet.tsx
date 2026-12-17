import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls, useIsPresent } from 'motion/react';
import { useFrame } from '@/components/app/frame';
import { backdrop, sheet, SHEET_CLOSE_DRAG } from '@/lib/motion';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

/** Bottom sheet. Closes on a backdrop tap, Escape, or dragging its top down. */
export function Sheet({ open, ...props }: SheetProps) {
  const frame = useFrame();
  if (!frame) return null;
  return createPortal(<AnimatePresence>{open && <SheetPanel key="sheet" {...props} />}</AnimatePresence>, frame);
}

function SheetPanel({ onClose, title, children }: Omit<SheetProps, 'open'>) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const drag = useDragControls();
  const present = useIsPresent();

  // Take focus while open, and give it back as soon as it starts closing
  useEffect(() => {
    if (!present) return;
    const opener = document.activeElement;
    panel.current?.focus({ preventScroll: true });
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [present]);

  useEffect(() => {
    if (!present) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      // Keep Tab inside the sheet
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0] ?? panel.current;
      const last = items.at(-1) ?? panel.current;
      const active = document.activeElement;
      const outside = !panel.current.contains(active) || active === panel.current;
      if (outside || active === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [present, onClose]);

  return (
    <div className="absolute inset-0 z-40 overflow-hidden" inert={!present}>
      <motion.div variants={backdrop} initial="hidden" animate="show" exit="exit" onClick={onClose} className="absolute inset-0 bg-ink/30" />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal
        aria-labelledby={titleId}
        tabIndex={-1}
        variants={sheet}
        initial="hidden"
        animate="show"
        exit="exit"
        drag="y"
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 1 }}
        onDragEnd={(_, { offset }) => {
          if (offset.y > SHEET_CLOSE_DRAG) onClose();
        }}
        className="absolute inset-x-0 bottom-0 flex max-h-[90%] flex-col rounded-t-3xl bg-bg shadow-pop outline-none!"
      >
        {/* Only the top drags, so the content below can scroll */}
        <div onPointerDown={(e) => drag.start(e)} className="shrink-0 cursor-grab touch-none px-[22px] pt-2.5 pb-3 select-none active:cursor-grabbing">
          <div className="mx-auto mb-4 h-[5px] w-10 rounded-full bg-line-2" />
          <h2 id={titleId} className="text-xl leading-tight font-extrabold tracking-[-0.015em]">
            {title}
          </h2>
        </div>
        <div className="app-scroll px-[22px] pb-[max(30px,env(safe-area-inset-bottom))]">{children}</div>
      </motion.div>
    </div>
  );
}

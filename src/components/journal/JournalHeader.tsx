import { useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotionConfig } from 'motion/react';
import { flushSync } from 'react-dom';
import { IconButton } from '@/components/ui/IconButton';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface JournalHeaderProps {
  query: string;
  onQuery: (query: string) => void;
}

// Opens from the search button outwards
const CLOSED = { clipPath: 'inset(0% 0% 0% 87% round 22px)', opacity: 0 };
const OPEN = { clipPath: 'inset(0% 0% 0% 0% round 22px)', opacity: 1 };

/** The title, with a search button that expands into an input */
export function JournalHeader({ query, onQuery }: JournalHeaderProps) {
  const reduced = useReducedMotionConfig();
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const show = () => {
    // Focus during the tap itself: iOS only opens the keyboard for that
    flushSync(() => setOpen(true));
    input.current?.focus();
  };
  const hide = () => {
    flushSync(() => setOpen(false));
    onQuery('');
    button.current?.focus();
  };

  return (
    <div className="relative flex items-center justify-between">
      <h1 className={cn('text-[30px] leading-[1.1] font-black tracking-[-0.025em] transition-opacity duration-200', open && 'opacity-0')}>Journal</h1>
      <IconButton ref={button} aria-label="Search entries" aria-expanded={open} inert={open} onClick={show}>
        <Search aria-hidden size={20} />
      </IconButton>
      <AnimatePresence>
        {open && (
          <motion.div
            role="search"
            initial={CLOSED}
            animate={OPEN}
            exit={CLOSED}
            transition={{ duration: reduced ? 0 : 0.35, ease }}
            className="absolute inset-0 flex items-center rounded-full bg-soft focus-within:shadow-[inset_0_0_0_2px_var(--teal)]"
          >
            <Search aria-hidden size={20} className="pointer-events-none absolute left-4 text-tx-3" />
            <input
              ref={input}
              type="search"
              enterKeyHint="search"
              aria-label="Search entries"
              placeholder="Search your notes"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') hide();
                // "Search" on a phone keyboard: results are already there, so just put the keyboard away
                if (e.key === 'Enter') e.currentTarget.blur();
              }}
              className="h-full min-w-0 flex-1 appearance-none bg-transparent pl-11 outline-none! placeholder:text-tx-3 [&::-webkit-search-cancel-button]:hidden"
            />
            <IconButton aria-label="Close search" onClick={hide} className="bg-transparent shadow-none">
              <X aria-hidden size={20} />
            </IconButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

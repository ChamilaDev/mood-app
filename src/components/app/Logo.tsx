/** The wave mark and the word "tide" */
export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
        <circle cx="16" cy="16" r="15" fill="var(--teal)" />
        <path d="M6 18c3-3 5-3 7 0s4 3 7 0 4-3 6 0" fill="none" stroke="var(--bg)" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="21" cy="11" r="3" fill="var(--m2)" />
      </svg>
      <b className="text-[23px] leading-none font-black tracking-[-0.03em]">tide</b>
    </span>
  );
}

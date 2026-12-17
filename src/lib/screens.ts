// Which layout each /app route uses, and how screens stack when moving between them.

export const TAB_PATHS = ['/app/today', '/app/journal', '/app/insights', '/app/habits'];
const FLOW_PATHS = ['/app/check-in', '/app/habits/new'];

export type ScreenKind = 'plain' | 'tab' | 'push' | 'flow';
export interface Screen {
  kind: ScreenKind;
  /** Screens with the same key share one layout: all the tabs sit in one TabLayout */
  key: string;
}

/** Higher screens slide over lower ones */
export const LEVEL: Record<ScreenKind, number> = { plain: 0, tab: 0, push: 1, flow: 2 };

export const normalise = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

export const screenFor = (pathname: string): Screen => {
  const path = normalise(pathname);
  if (TAB_PATHS.includes(path)) return { kind: 'tab', key: 'tabs' };
  if (FLOW_PATHS.includes(path)) return { kind: 'flow', key: path };
  if (/^\/app\/habits\/[^/]+$/.test(path)) return { kind: 'push', key: path };
  return { kind: 'plain', key: path };
};

/** Welcome ↔ tabs: a plain cross-fade */
export const fadeScreen = { enter: { opacity: 0 }, exit: { opacity: 0, transition: { duration: 0.25 } } };

import { useSyncExternalStore } from 'react';

// Capability, not user agent: a small touch screen is a phone.
const phone = window.matchMedia('(max-width: 600px) and (pointer: coarse)');

const hasFlag = (name: string) => new URLSearchParams(window.location.search).get(name) === '1';

// Read once at load: in-app navigation drops the query string, but the app is still embedded.
// A reload inside the frame drops it too, hence the frame check.
const embedded = hasFlag('embed') || window.self !== window.top;

const subscribe = (onChange: () => void) => {
  phone.addEventListener('change', onChange);
  return () => phone.removeEventListener('change', onChange);
};

export const isPhone = () => phone.matches;
/** isPhone() that re-renders when the answer changes */
export const useIsPhone = () => useSyncExternalStore(subscribe, isPhone);
/** The app is running inside the Showcase phone frame (/app?embed=1) */
export const isEmbed = () => embedded;
/** ?desktop=1 shows the Showcase page even on a phone */
export const forceDesktop = () => hasFlag('desktop');

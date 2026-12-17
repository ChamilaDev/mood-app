import { createContext, useContext } from 'react';

/** The AppFrame element. Sheets render into it, so they cover the app column and not the whole desktop page. */
export const FrameContext = createContext<HTMLElement | null>(null);
export const useFrame = () => useContext(FrameContext);

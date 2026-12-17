import { create } from 'zustand';

interface ToastState {
  toast: { id: number; text: string } | null;
}

/** Not persisted: the message showing right now */
export const useToast = create<ToastState>()(() => ({ toast: null }));

let nextId = 0;
export const showToast = (text: string) => useToast.setState({ toast: { id: ++nextId, text } });
export const hideToast = () => useToast.setState({ toast: null });

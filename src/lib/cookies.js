import { useSyncExternalStore } from 'react';

const KEY = 'cookie-choice';
const listeners = new Set();
let memory = null;
const read = () => { try { return localStorage.getItem(KEY) || memory; } catch { return memory; } };

export function setCookieChoice(value) {
  memory = value;
  try { localStorage.setItem(KEY, value); } catch { /* private mode: keep it in memory */ }
  listeners.forEach((fn) => fn());
}
// null = not chosen yet, 'all' or 'essential'. 'server' while the page is being built.
export const useCookieChoice = () =>
  useSyncExternalStore((fn) => { listeners.add(fn); return () => listeners.delete(fn); }, read, () => 'server');

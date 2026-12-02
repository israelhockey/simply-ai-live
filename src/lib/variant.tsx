import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * A/B style variants.
 * "a" = original warm playful look (landing page "/").
 * "b" = bold blue + lime look (landing page "/learnaitoday").
 * The choice is remembered in the browser so every later page keeps the
 * same style for that visitor.
 */
export type Variant = "a" | "b";

const STORAGE_KEY = "sail_variant";
const CHANGE_EVENT = "sail-variant-change";

const VariantContext = createContext<Variant>("a");

export function useVariant(): Variant {
  return useContext(VariantContext);
}

export function setVariant(next: Variant) {
  if (typeof window === "undefined") return;
  if (window.localStorage.getItem(STORAGE_KEY) !== next) {
    window.localStorage.setItem(STORAGE_KEY, next);
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Call from a landing page to lock the visitor into that style. */
export function useLockVariant(next: Variant) {
  useEffect(() => {
    setVariant(next);
  }, [next]);
}

function read(): Variant {
  if (typeof window === "undefined") return "a";
  return window.localStorage.getItem(STORAGE_KEY) === "b" ? "b" : "a";
}

export function VariantProvider({ children }: { children: ReactNode }) {
  const [variant, setLocal] = useState<Variant>("a");

  useEffect(() => {
    const sync = () => setLocal(read());
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("theme-b", variant === "b");
  }, [variant]);

  return <VariantContext.Provider value={variant}>{children}</VariantContext.Provider>;
}

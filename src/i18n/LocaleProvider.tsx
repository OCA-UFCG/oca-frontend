"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "./config";
import type { CommonDictionary } from "./dictionaries";

interface LocaleContextValue {
  locale: Locale;
  t: CommonDictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export const LocaleProvider = ({
  locale,
  t,
  children,
}: LocaleContextValue & { children: ReactNode }) => (
  <LocaleContext.Provider value={{ locale, t }}>
    {children}
  </LocaleContext.Provider>
);

/**
 * Idioma atual e textos comuns, para componentes de cliente.
 * @example const { locale, t } = useLocale(); t.nav.home
 */
export const useLocale = (): LocaleContextValue => {
  const value = useContext(LocaleContext);

  if (!value) {
    throw new Error(
      "useLocale() foi chamado fora do LocaleProvider; esperado dentro do layout de src/app/(site)/[lang].",
    );
  }

  return value;
};

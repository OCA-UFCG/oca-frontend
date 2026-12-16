"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "./config";
import type { CommonDictionary } from "./dictionaries";
import type { ISection } from "@/utils/interfaces";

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

/**
 * Rótulo de um item de menu (constants.ts) no idioma atual; sem chave de
 * tradução, cai no nome em português.
 * @example const label = useSectionLabel(); label(sections.home)
 */
export const useSectionLabel = (): ((section: ISection) => string) => {
  const { t } = useLocale();

  return ({ navKey, projectSlug, name }) => {
    if (navKey) return t.nav[navKey];

    return (projectSlug && t.projectMenu[projectSlug]) || name;
  };
};

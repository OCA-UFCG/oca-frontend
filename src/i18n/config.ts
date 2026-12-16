// Idiomas do site. O português fica sem prefixo na URL (os links antigos e o
// que o Google já indexou continuam valendo); o inglês vive em /en/...
// O middleware reescreve internamente as URLs sem prefixo para /pt-BR/...,
// que é o valor que o segmento [lang] recebe.
export const LOCALES = ["pt-BR", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pt-BR";

// Prefixo de URL de cada idioma; o padrão não tem prefixo.
const URL_PREFIX: Record<Locale, string> = { "pt-BR": "", en: "/en" };

// Rotas que ficam fora do [lang] (outro layout raiz ou sem tradução):
// nunca ganham prefixo.
const UNLOCALIZED_PREFIXES = ["/croqui", "/api"];

/** Props das páginas e layouts dentro de src/app/(site)/[lang]. */
export interface LocaleParams {
  params: { lang: Locale };
}

/**
 * Preenche os {campos} de um texto do dicionário.
 * @example interpolate("Tela da plataforma {name}", { name: "SEDES" })
 */
export const interpolate = (
  template: string,
  values: Record<string, string>,
): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/**
 * Idioma de um caminho visível no navegador.
 * @example localeFromPathname("/en/about") // "en"
 */
export const localeFromPathname = (pathname: string): Locale =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : DEFAULT_LOCALE;

/**
 * Remove o prefixo de idioma, devolvendo o caminho em português.
 * @example stripLocale("/en/projetos") // "/projetos"
 */
export const stripLocale = (pathname: string): string => {
  if (localeFromPathname(pathname) === DEFAULT_LOCALE) return pathname;

  return pathname.slice(URL_PREFIX.en.length) || "/";
};

/**
 * Caminho interno no idioma pedido. Links externos, âncoras e rotas fora
 * do [lang] (croqui, api) voltam como vieram.
 * @example localizePath("/about", "en") // "/en/about"
 */
export const localizePath = (path: string, locale: Locale): string => {
  if (!path.startsWith("/")) return path;
  if (UNLOCALIZED_PREFIXES.some((prefix) => path.startsWith(prefix))) {
    return path;
  }

  const prefix = URL_PREFIX[locale];

  return path === "/" ? prefix || "/" : `${prefix}${path}`;
};

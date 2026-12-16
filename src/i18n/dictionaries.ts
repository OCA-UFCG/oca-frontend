import type { Locale } from "./config";
import ptBR from "./dictionaries/pt-BR.json";
import enJson from "./dictionaries/en.json";
import { getProjectMenu } from "./projects";

// Mesmo formato do atlas-desertificacao-frontend: um JSON por idioma,
// agrupado por seção. O português é a referência dos tipos; anotar o inglês
// com Dictionary faz o build falhar se faltar alguma chave nele.
export type Dictionary = typeof ptBR;

const en: Dictionary = enJson;

const DICTIONARIES: Record<Locale, Dictionary> = { "pt-BR": ptBR, en };

/**
 * Textos do site no idioma pedido. Só roda no servidor, para os JSONs não
 * irem inteiros para o navegador; os componentes de cliente recebem a parte
 * comum pelo LocaleProvider.
 * @example const t = getDictionary(params.lang); t.nav.home
 */
export const getDictionary = (locale: Locale): Dictionary =>
  DICTIONARIES[locale];

export type CommonDictionary = Pick<
  Dictionary,
  "header" | "languages" | "nav" | "footer" | "carousel"
> & { projectMenu: Record<string, string> };

/** Parte usada por componentes de cliente de todas as páginas (header, rodapé, carrossel). */
export const getCommonDictionary = (locale: Locale): CommonDictionary => {
  const { header, languages, nav, footer, carousel } = getDictionary(locale);

  return {
    header,
    languages,
    nav,
    footer,
    carousel,
    projectMenu: getProjectMenu(locale),
  };
};

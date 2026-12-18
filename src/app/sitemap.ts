import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/constants";
import { PROJECTS } from "@/utils/projects";
import { localizePath } from "@/i18n/config";
import { getNewsList } from "@/utils/news";

const PAGES = [
  "",
  "/projetos",
  "/pesquisa",
  "/noticias",
  "/map",
  "/croqui",
  "/about",
  "/team",
  "/collab",
  "/infra",
  "/faq",
  "/contact-us",
];

// Cada página aparece com a alternativa em inglês (hreflang), para o Google
// ligar /about a /en/about em vez de tratá-las como conteúdo duplicado.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Sem o Contentful no ar, o sitemap sai sem as notícias em vez de quebrar.
  const news = await getNewsList("pt-BR").catch(() => []);

  return [
    ...PAGES,
    ...PROJECTS.map(({ slug }) => `/projetos/${slug}`),
    ...news.map(({ slug }) => `/noticias/${slug}`),
  ].map((path) => {
    const page = path || "/";
    const languages = {
      "pt-BR": `${SITE_URL}${localizePath(page, "pt-BR")}`,
      en: `${SITE_URL}${localizePath(page, "en")}`,
    };

    return { url: `${SITE_URL}${path}`, alternates: { languages } };
  });
}

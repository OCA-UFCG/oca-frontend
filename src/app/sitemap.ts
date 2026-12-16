import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/constants";
import { PROJECTS } from "@/utils/projects";
import { localizePath } from "@/i18n/config";

const PAGES = [
  "",
  "/projetos",
  "/pesquisa",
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
export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...PROJECTS.map(({ slug }) => `/projetos/${slug}`)].map(
    (path) => {
      const page = path || "/";
      const languages = {
        "pt-BR": `${SITE_URL}${localizePath(page, "pt-BR")}`,
        en: `${SITE_URL}${localizePath(page, "en")}`,
      };

      return { url: `${SITE_URL}${path}`, alternates: { languages } };
    },
  );
}

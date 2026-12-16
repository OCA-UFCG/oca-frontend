import type { Locale } from "./config";
import {
  PERIOD_PRESENT_EN,
  PROJECTS_EN,
  STATUS_EN,
  type ProjectText,
} from "./projects.en";
import {
  HOME_PROJECTS,
  PLATFORM_PROJECTS,
  PROJECTS,
  type IProject,
} from "@/utils/projects";

const translatePeriod = (period?: string) =>
  period?.replace(PERIOD_PRESENT_EN[0], PERIOD_PRESENT_EN[1]);

// Campos ausentes na tradução ficam em português: melhor um parágrafo sem
// tradução do que um buraco na página.
const applyText = (project: IProject, text: ProjectText): IProject => ({
  ...project,
  ...text,
  status: STATUS_EN[project.status] ?? project.status,
  period: translatePeriod(project.period),
  platform: project.platform && { ...project.platform, ...text.platform },
});

const translate = (project: IProject, locale: Locale): IProject =>
  locale === "en"
    ? applyText(project, PROJECTS_EN[project.slug] ?? {})
    : project;

/**
 * Projetos no idioma pedido, na ordem de src/utils/projects.ts.
 * @example getProjects("en").map(({ name }) => name)
 */
export const getProjects = (locale: Locale): IProject[] =>
  PROJECTS.map((project) => translate(project, locale));

/** Projeto pelo slug, já traduzido; undefined se o slug não existe. */
export const findProject = (
  slug: string,
  locale: Locale,
): IProject | undefined => {
  const project = PROJECTS.find((candidate) => candidate.slug === slug);

  return project && translate(project, locale);
};

/** Projetos da seção Projetos da Home, na ordem do design. */
export const getHomeProjects = (locale: Locale): IProject[] =>
  HOME_PROJECTS.map((project) => translate(project, locale));

/** Projetos da seção Plataformas da Home, na ordem do design. */
export const getPlatformProjects = (locale: Locale): IProject[] =>
  PLATFORM_PROJECTS.map((project) => translate(project, locale));

/** Nome de cada projeto no menu Projetos, por slug. */
export const getProjectMenu = (locale: Locale): Record<string, string> =>
  Object.fromEntries(
    getProjects(locale).map(({ slug, name, menu }) => [slug, menu ?? name]),
  );

import Template from "@/templates/hubTemplate";
import { ProjectCard } from "@/components/Redesign/Blocks";
import {
  Heading,
  HeroGrid,
  Numbers,
  Title,
} from "@/components/Redesign/styles";
import { type LocaleParams } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { getProjects } from "@/i18n/projects";
import { PROJECTS } from "@/utils/projects";
import { Grid, List } from "./styles";

// Números do Figma de 08/11/2026; projetos contados de PROJECTS.
const NUMBERS: {
  value: string;
  key: keyof Dictionary["projectsPage"]["numbers"];
}[] = [
  { value: `${String(PROJECTS.length).padStart(2, "0")}+`, key: "projects" },
  { value: "05+", key: "platforms" },
  { value: "50+", key: "partners" },
];

export default function Projects({ params }: LocaleParams) {
  const t = getDictionary(params.lang).projectsPage;

  return (
    <Template>
      <HeroGrid $blob="/redesign/blob-verde-projetos.svg">
        <div>
          <Title>{t.title}</Title>
          <p>{t.intro}</p>
        </div>
        <Numbers aria-label={t.numbersLabel}>
          {NUMBERS.map(({ value, key }) => (
            <li key={key}>
              <strong>{value}</strong>
              {t.numbers[key]}
            </li>
          ))}
        </Numbers>
      </HeroGrid>

      <List>
        <Heading>{t.all}</Heading>
        <Grid>
          {getProjects(params.lang).map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={params.lang}
            />
          ))}
        </Grid>
      </List>
    </Template>
  );
}

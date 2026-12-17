import Image from "next/image";
import Template from "@/templates/hubTemplate";
import {
  Heading,
  HeroGrid,
  Numbers,
  Title,
} from "@/components/Redesign/styles";
import { REVALIDATE } from "@/utils/constants";
import { getContent } from "@/utils/contentful";
import { IPublication } from "@/utils/interfaces";
import { addDetails } from "@/utils/publications";
import { RESEARCH_PAGE_QUERY } from "@/utils/queries";
import Publications from "./Publications";
import { Lines } from "./styles";
import { type LocaleParams } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";

export const revalidate = REVALIDATE;

// Os nomes das linhas ficam em "research.lines" nos dicionários de src/i18n.
const LINES: { key: keyof Dictionary["research"]["lines"]; img: string }[] = [
  { key: "ecosystemServices", img: "/redesign/linha-arvore.jpg" },
  { key: "modeling", img: "/redesign/linha-modelagem.jpg" },
  { key: "platforms", img: "/redesign/linha-plataformas.jpg" },
  { key: "desertification", img: "/redesign/linha-pedras.jpg" },
];

export default async function Research({ params }: LocaleParams) {
  const { research: t, publications: publicationsText } = getDictionary(
    params.lang,
  );
  const {
    publicationsCollection: { items },
  }: { publicationsCollection: { items: IPublication[] } } =
    await getContent(RESEARCH_PAGE_QUERY);
  const publications = await addDetails(items);
  const numbers = [
    {
      value: `${String(publications.length).padStart(2, "0")}+`,
      label: t.numbers.publications,
    },
    { value: "30+", label: t.numbers.researchers },
  ];

  return (
    <Template>
      <HeroGrid $blob="/redesign/blob-bege.svg">
        <div>
          <Title>{t.title}</Title>
          <p>{t.intro}</p>
        </div>
        <Numbers aria-label={t.numbersLabel}>
          {numbers.map(({ value, label }) => (
            <li key={label}>
              <strong>{value}</strong>
              {label}
            </li>
          ))}
        </Numbers>
      </HeroGrid>

      <Lines>
        <p>{t.linesEyebrow}</p>
        <Heading>{t.linesTitle}</Heading>
        <p>{t.linesText}</p>
        <ul>
          {LINES.map(({ key, img }) => (
            <li key={key}>
              <Image
                src={img}
                alt=""
                fill
                sizes="(max-width: 1000px) 100vw, 640px"
              />
              <span>{t.lines[key]}</span>
            </li>
          ))}
        </ul>
      </Lines>

      <Publications items={publications} t={publicationsText} />
    </Template>
  );
}

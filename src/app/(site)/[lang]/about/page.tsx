import Image from "next/image";
import type { IconType } from "react-icons";
import { LuBookOpen, LuChartLine, LuUsers } from "react-icons/lu";
import Template from "@/templates/hubTemplate";
import { PartnerLogos, Sparkle } from "@/components/Redesign/Blocks";
import { Heading, Hero, IconBadge, Title } from "@/components/Redesign/styles";
import {
  Acting,
  ActingTop,
  Areas,
  Partners,
  Photo,
  Pillars,
  Territory,
  TerritoryPhoto,
  TerritoryText,
  UfcgNote,
  Who,
  Work,
} from "./styles";
import { type LocaleParams } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";

// Conteúdo estático do design (Figma "Página OCA", tela Sobre).
// Os textos ficam em "about" nos dicionários de src/i18n.
const PILLARS: { key: keyof Dictionary["about"]["pillars"]; Icon: IconType }[] =
  [
    { key: "science", Icon: LuBookOpen },
    { key: "technology", Icon: LuChartLine },
    { key: "localKnowledge", Icon: LuUsers },
  ];

const AREAS: { key: keyof Dictionary["about"]["areas"]; img: string }[] = [
  { key: "platforms", img: "/redesign/area-plataformas.jpg" },
  { key: "monitoring", img: "/redesign/area-monitoramento.jpg" },
  { key: "geospatial", img: "/redesign/area-geoespacial.jpg" },
  { key: "indicators", img: "/redesign/area-indicadores.jpg" },
];

export default function About({ params }: LocaleParams) {
  const t = getDictionary(params.lang).about;

  return (
    <Template>
      <Hero $blob="/redesign/blob-bege.svg">
        <Title>{t.title}</Title>
        <p>{t.intro}</p>
      </Hero>

      <Who>
        <div>
          <Heading>{t.whoTitle}</Heading>
          <p>{t.whoText}</p>
          <UfcgNote>
            <Image
              src="/redesign/parceiro-ufcg.png"
              alt={t.ufcgCrestAlt}
              width={96}
              height={97}
            />
            <p>{t.ufcgText}</p>
          </UfcgNote>
        </div>
        <Photo $ratio="628 / 382">
          <Image
            src="/redesign/sobre-equipe.jpg"
            alt={t.teamPhotoAlt}
            fill
            sizes="(max-width: 1000px) 100vw, 640px"
          />
          <Sparkle size={32} floating />
        </Photo>
      </Who>

      <Territory>
        <TerritoryText>
          <Sparkle size={48} />
          <h2>{t.territoryTitle}</h2>
          <p>{t.territoryText}</p>
        </TerritoryText>
        <TerritoryPhoto>
          <Image
            src="/redesign/sobre-territorio.jpg"
            alt={t.territoryPhotoAlt}
            fill
            sizes="(max-width: 1000px) 100vw, 50vw"
          />
        </TerritoryPhoto>
      </Territory>

      <Acting>
        <ActingTop>
          <div>
            <Heading>{t.actingTitle}</Heading>
            <h3>{t.actingLead}</h3>
            <p>{t.actingText}</p>
          </div>
          <Photo $ratio="465 / 196">
            <Image
              src="/redesign/sobre-atuacao.jpg"
              alt={t.actingPhotoAlt}
              fill
              sizes="(max-width: 1000px) 100vw, 465px"
            />
            <Sparkle size={32} floating />
          </Photo>
        </ActingTop>
        <Pillars>
          {PILLARS.map(({ key, Icon }) => (
            <li key={key}>
              <IconBadge>
                <Icon size={18} aria-hidden />
              </IconBadge>
              {t.pillars[key]}
            </li>
          ))}
        </Pillars>
      </Acting>

      <Work>
        <Heading>{t.workTitle}</Heading>
        <p>{t.workText}</p>
        <h3>{t.areasTitle}</h3>
        <Areas>
          {AREAS.map(({ key, img }, i) => (
            <li key={key}>
              <Photo $ratio="300 / 186" style={{ borderRadius: 0 }}>
                <Image
                  src={img}
                  alt=""
                  fill
                  sizes="(max-width: 1000px) 50vw, 300px"
                />
              </Photo>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h4>{t.areas[key]}</h4>
            </li>
          ))}
        </Areas>
      </Work>

      <Partners>
        <Heading>{t.partnersTitle}</Heading>
        <PartnerLogos />
      </Partners>
    </Template>
  );
}

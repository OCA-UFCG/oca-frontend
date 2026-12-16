import Image from "next/image";
import {
  LuArrowRight,
  LuChartColumn,
  LuExternalLink,
  LuInstagram,
  LuMail,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import Template from "@/templates/hubTemplate";
import Carousel from "@/components/Redesign/Carousel";
import {
  InstagramGrid,
  PartnerLogos,
  ProjectCard,
  Sparkle,
} from "@/components/Redesign/Blocks";
import {
  Button,
  ButtonLink,
  CardBody,
  Cards,
  Card,
  Heading,
  IconBadge,
  SectionTop,
} from "@/components/Redesign/styles";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/utils/constants";
import { PROJECTS } from "@/utils/projects";
import { getHomeProjects, getPlatformProjects } from "@/i18n/projects";
import {
  Eyebrow,
  Follow,
  FollowCards,
  Hero,
  Section,
  Stats,
  Thumb,
  Who,
  WhoPhoto,
  WhoText,
} from "./styles";
import NewsletterForm from "./NewsletterForm";
import { interpolate, localizePath, type LocaleParams } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";

// Números do Figma de 08/11/2026.
const STATS: { value: string; key: keyof Dictionary["home"]["stats"] }[] = [
  { value: `${String(PROJECTS.length).padStart(2, "0")}+`, key: "projects" },
  { value: "15+", key: "years" },
  { value: "50+", key: "participants" },
  { value: "20+", key: "partners" },
];

export default function Home({ params }: LocaleParams) {
  const href = (path: string) => localizePath(path, params.lang);
  const t = getDictionary(params.lang);
  const home = t.home;

  return (
    <Template>
      <Hero>
        <Image
          src="/redesign/home-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <h1>{home.heroTitle}</h1>
        <p>{home.heroText}</p>
        <ButtonLink href={href("/projetos")} $small>
          {home.heroCta}
        </ButtonLink>
      </Hero>

      <Stats aria-label={home.stats.label}>
        {STATS.map(({ value, key }) => (
          <li key={key}>
            <LuChartColumn size={24} aria-hidden />
            <strong>{value}</strong>
            {home.stats[key]}
          </li>
        ))}
      </Stats>

      <Section $tone="surface">
        <SectionTop>
          <div>
            <Eyebrow>{home.projectsEyebrow}</Eyebrow>
            <Heading>{home.projectsTitle}</Heading>
          </div>
          <ButtonLink href={href("/projetos")} $small>
            {home.allProjects} <LuArrowRight size={16} aria-hidden />
          </ButtonLink>
        </SectionTop>
        <Carousel label={home.projectsTitle}>
          <Cards>
            {getHomeProjects(params.lang).map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={params.lang}
              />
            ))}
          </Cards>
        </Carousel>
      </Section>

      <Section $tone="background">
        <SectionTop>
          <div>
            <Eyebrow>{home.platformsEyebrow}</Eyebrow>
            <Heading>{home.platformsTitle}</Heading>
          </div>
        </SectionTop>
        <Carousel label={home.platformsTitle}>
          <Cards>
            {getPlatformProjects(params.lang).map(({ slug, platform }) => {
              const { name, summary, card, url } = platform!;

              return (
                <li key={slug}>
                  <Thumb>
                    <Image
                      src={card}
                      alt={interpolate(home.platformScreenAlt, { name })}
                      fill
                      sizes="382px"
                    />
                  </Thumb>
                  <CardBody>
                    <h3>{name}</h3>
                    <p>{summary}</p>
                    {url ? (
                      <ButtonLink
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-card
                      >
                        {home.access} <LuExternalLink size={16} aria-hidden />
                      </ButtonLink>
                    ) : (
                      <ButtonLink href={href(`/projetos/${slug}`)} data-card>
                        {home.learnMore} <LuArrowRight size={16} aria-hidden />
                      </ButtonLink>
                    )}
                  </CardBody>
                </li>
              );
            })}
          </Cards>
        </Carousel>
      </Section>

      <Who>
        <WhoPhoto>
          <Image
            src="/redesign/sobre-equipe.jpg"
            alt={home.whoPhotoAlt}
            fill
            sizes="(max-width: 1000px) 100vw, 50vw"
          />
          <Sparkle size={32} floating />
        </WhoPhoto>
        <WhoText>
          <p>{home.whoEyebrow}</p>
          <h2>{home.whoTitle}</h2>
          <p>{home.whoText}</p>
          <ButtonLink href={href("/about")} $small>
            {home.learnMore}
          </ButtonLink>
        </WhoText>
      </Who>

      <Section $tone="surface">
        <Heading>{home.partnersTitle}</Heading>
        <Carousel label={home.partnersTitle}>
          <PartnerLogos />
        </Carousel>
      </Section>

      <Follow>
        <Heading>{home.followTitle}</Heading>
        <FollowCards>
          <Card>
            <h3>
              <IconBadge>
                <LuInstagram size={18} aria-hidden />
              </IconBadge>
              Instagram
            </h3>
            <InstagramGrid count={3} locale={params.lang} />
            <p>@oca.ufcg</p>
            <ButtonLink
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {home.follow}
            </ButtonLink>
          </Card>
          <Card>
            <h3>
              <IconBadge>
                <FaWhatsapp size={18} aria-hidden />
              </IconBadge>
              {home.whatsappTitle}
            </h3>
            <p>{home.whatsappText}</p>
            {WHATSAPP_URL ? (
              <ButtonLink
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {home.whatsappCta}
              </ButtonLink>
            ) : (
              <Button disabled>{home.whatsappCta}</Button>
            )}
          </Card>
          <Card>
            <h3>
              <IconBadge>
                <LuMail size={18} aria-hidden />
              </IconBadge>
              {home.newsletterTitle}
            </h3>
            <NewsletterForm locale={params.lang} t={t.newsletter} />
          </Card>
        </FollowCards>
      </Follow>
    </Template>
  );
}

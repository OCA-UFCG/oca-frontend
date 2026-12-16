import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowRight, LuExternalLink } from "react-icons/lu";
import Template from "@/templates/hubTemplate";
import { PartnerLogos } from "@/components/Redesign/Blocks";
import { ButtonLink, Heading, SectionTop } from "@/components/Redesign/styles";
import { PROJECTS } from "@/utils/projects";
import {
  Banner,
  Gallery,
  Intro,
  Light,
  Others,
  Platform,
  Screenshot,
  SubHeading,
  Text,
} from "./styles";
import VideoBox from "./VideoBox";
import { interpolate, localizePath, type LocaleParams } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { findProject } from "@/i18n/projects";

type ProjectParams = { params: LocaleParams["params"] & { slug: string } };

// ponytail: "Últimas atualizações" do design entra quando houver fonte de notícias (Contentful)
export const dynamicParams = false;
export const generateStaticParams = () =>
  PROJECTS.map(({ slug }) => ({ slug }));

export const generateMetadata = ({ params }: ProjectParams) => {
  const project = findProject(params.slug, params.lang);

  return { title: project?.title ?? project?.name };
};

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function ProjectPage({ params }: ProjectParams) {
  const project = findProject(params.slug, params.lang);
  if (!project) notFound();

  const { projectPage: t, video: videoText } = getDictionary(params.lang);

  const { name, title, status, partners, about, platform, gallery, video } =
    project;
  const others = project.others.map((slug) => findProject(slug, params.lang)!);

  return (
    <Template>
      <Banner>
        <Image src={project.banner} alt="" fill priority sizes="100vw" />
      </Banner>

      <Intro>
        <span>{status}</span>
        <h1>{title ?? name}</h1>
        <SubHeading>{t.aboutProject}</SubHeading>
        <Text>
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {platform && <strong>{platform.intro}</strong>}
        </Text>
      </Intro>

      {platform && (
        <>
          <Platform>
            <div>
              <Image
                src={platform.logo}
                alt={platform.name}
                width={140}
                height={64}
              />
              <h2>{platform.title}</h2>
              <p>{platform.summary}</p>
              {platform.url && (
                <ButtonLink href={platform.url} {...external}>
                  {t.openPlatform} <LuExternalLink size={16} aria-hidden />
                </ButtonLink>
              )}
            </div>
            <Screenshot>
              <Image
                src={platform.screenshot}
                alt={interpolate(t.platformScreenAlt, { name: platform.name })}
                fill
                sizes="(max-width: 1000px) 100vw, 640px"
              />
            </Screenshot>
          </Platform>

          <Intro>
            <SubHeading>{t.aboutPlatform}</SubHeading>
            <Text>
              {platform.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {platform.url && (
                <a href={platform.url} {...external}>
                  {platform.cta}
                </a>
              )}
            </Text>
          </Intro>
        </>
      )}

      <Light>
        <SubHeading>{t.partners}</SubHeading>
        <PartnerLogos names={[...partners, "UFCG"]} />
      </Light>

      {gallery && (
        <Light>
          <SubHeading>{t.gallery}</SubHeading>
          <Gallery>
            {video && (
              <li>
                <VideoBox
                  {...video}
                  title={interpolate(t.videoTitle, { name })}
                  labels={videoText}
                />
              </li>
            )}
            {gallery.map((src) => (
              <li key={src}>
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 1000px) 50vw, 640px"
                />
              </li>
            ))}
          </Gallery>
        </Light>
      )}

      <Light>
        <SectionTop>
          <Heading>{t.others}</Heading>
          <ButtonLink href={localizePath("/projetos", params.lang)} $small>
            {t.allProjects} <LuArrowRight size={16} aria-hidden />
          </ButtonLink>
        </SectionTop>
        <Others>
          {others.map(({ slug, name, short, image }) => (
            <li key={slug}>
              <div>
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 1000px) 100vw, 420px"
                />
              </div>
              <div>
                {short ?? name}
                <Link
                  href={localizePath(`/projetos/${slug}`, params.lang)}
                  data-card
                >
                  {t.learnMore} <LuArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </Others>
      </Light>
    </Template>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache, type ReactNode } from "react";
import { MdChevronRight } from "react-icons/md";
import {
  documentToReactComponents,
  type Options,
} from "@contentful/rich-text-react-renderer";
import Template from "@/templates/hubTemplate";
import NewsCard from "@/components/News/NewsCard";
import { Heading, SectionTop } from "@/components/Redesign/styles";
import { interpolate, localizePath, type LocaleParams } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { INSTAGRAM_ARTICLE } from "@/components/News/imageFocus";
import { REVALIDATE } from "@/utils/constants";
import { contentfulImage } from "@/utils/contentfulImage";
import {
  formatNewsDate,
  getNewsArticle,
  getNewsList,
  readingMinutes,
  type INewsArticle,
  type INewsImage,
} from "@/utils/news";
import Share from "./Share";
import {
  Body,
  Breadcrumb,
  Byline,
  Cover,
  Figure,
  Gallery,
  Header,
  Lead,
  Meta,
  Related,
  SeeAll,
} from "./styles";

type NewsParams = { params: LocaleParams["params"] & { slug: string } };

export const revalidate = REVALIDATE;

// Notícia nova no Contentful abre sem precisar de outro build.
export const dynamicParams = true;

export const generateStaticParams = async () => {
  try {
    return (await getNewsList("pt-BR")).map(({ slug }) => ({ slug }));
  } catch {
    return [];
  }
};

// Metadados e página pedem a mesma notícia: uma consulta só.
const loadArticle = cache(getNewsArticle);

export const generateMetadata = async ({
  params,
}: NewsParams): Promise<Metadata> => {
  const article = await loadArticle(params.slug, params.lang);
  if (!article) return {};

  return {
    title: article.title,
    description: article.lead,
    openGraph: {
      title: article.title,
      description: article.lead,
      type: "article",
      publishedTime: article.date,
      images: [contentfulImage(article.cover.url, 1200)],
    },
  };
};

const RELATED = 3;

const Photo = ({
  image,
  width,
  height,
}: {
  image: INewsImage;
  width: number;
  height?: number;
}) => (
  <Figure $height={height}>
    <div>
      <Image
        src={contentfulImage(image.url, width)}
        alt={image.title ?? ""}
        fill
        sizes="(max-width: 1000px) 100vw, 1280px"
      />
    </div>
    {image.description && <figcaption>{image.description}</figcaption>}
  </Figure>
);

/** Como cada bloco do texto rico do Contentful vira HTML. */
const richTextOptions = ({ links }: INewsArticle["body"]): Options => {
  const assets = new Map(links.assets.block.map((a) => [a.sys.id, a]));
  const entries = new Map(links.entries.block.map((e) => [e.sys.id, e]));

  return {
    renderNode: {
      "embedded-asset-block": (node) => {
        const asset = assets.get(node.data.target.sys.id);

        return asset ? <Photo image={asset} width={2000} /> : null;
      },
      "embedded-entry-block": (node) => {
        const entry = entries.get(node.data.target.sys.id);
        if (!entry || !("imagesCollection" in entry)) return null;

        return (
          <Gallery
            $landscape={entry.imagesCollection.items.every(
              ({ width, height }) => width > height,
            )}
          >
            {entry.imagesCollection.items.map((image) => (
              <Photo key={image.url} image={image} width={1000} />
            ))}
          </Gallery>
        );
      },
      hyperlink: (node, children: ReactNode) => {
        const uri: string = node.data.uri;
        const external = /^https?:\/\//.test(uri);

        return (
          <a
            href={uri}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            {children}
          </a>
        );
      },
    },
  };
};

export default async function NewsArticle({ params }: NewsParams) {
  const { lang, slug } = params;
  const article = await loadArticle(slug, lang);
  if (!article) notFound();

  const { newsArticle: t, newsCard } = getDictionary(lang);
  const related = (await getNewsList(lang))
    .filter((news) => news.slug !== slug)
    .slice(0, RELATED);
  const minutes = readingMinutes(article.body.json);
  const date = formatNewsDate(article.date, lang);

  return (
    <Template compact>
      <Header as="header">
        <Breadcrumb aria-label={t.breadcrumb}>
          <ol>
            <li>
              <Link href={localizePath("/", lang)}>{t.home}</Link>
              <MdChevronRight size={16} aria-hidden />
            </li>
            <li>
              <Link href={localizePath("/noticias", lang)}>
                {getDictionary(lang).nav.news}
              </Link>
              <MdChevronRight size={16} aria-hidden />
            </li>
            <li>
              <span aria-current="page">{article.title}</span>
            </li>
          </ol>
        </Breadcrumb>

        <Meta>
          <time dateTime={article.date.slice(0, 10)}>{date}</time>
          {" · "}
          {interpolate(t.readingTime, { minutes: String(minutes) })}
        </Meta>
        <h1>{article.title}</h1>
        <Lead>{article.lead}</Lead>

        <Byline>
          {article.author ? (
            <span>{interpolate(t.by, { author: article.author })}</span>
          ) : (
            <span />
          )}
          <Share title={article.title} label={t.share} copiedLabel={t.copied} />
        </Byline>
      </Header>

      <Cover as="div" $focusLeft={slug === INSTAGRAM_ARTICLE}>
        <Figure $height={520}>
          <div>
            <Image
              src={contentfulImage(article.cover.url, 2000)}
              alt={article.cover.title ?? ""}
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 1280px"
            />
          </div>
          {article.cover.description && (
            <figcaption>{article.cover.description}</figcaption>
          )}
        </Figure>
      </Cover>

      <Body as="article">
        {documentToReactComponents(
          article.body.json,
          richTextOptions(article.body),
        )}
      </Body>

      {related.length > 0 && (
        <Related>
          <SectionTop>
            <Heading as="h2">{t.related}</Heading>
            <SeeAll href={localizePath("/noticias", lang)}>{t.seeAll}</SeeAll>
          </SectionTop>
          <ul>
            {related.map((news) => (
              <li key={news.slug}>
                <NewsCard
                  news={{
                    ...news,
                    formattedDate: formatNewsDate(news.date, lang),
                  }}
                  locale={lang}
                  t={newsCard}
                />
              </li>
            ))}
          </ul>
        </Related>
      )}
    </Template>
  );
}

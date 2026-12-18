// Notícias (/noticias): vêm do Contentful, tipos "newsArticle" e
// "newsGallery". Nas imagens, o título é o texto alternativo e a descrição
// é a legenda.
import type { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import type { Locale } from "@/i18n/config";
import { getContent } from "./contentful";

export type RichTextDocument = Parameters<typeof documentToReactComponents>[0];

export interface INewsImage {
  url: string;
  width: number;
  height: number;
  title: string | null;
  description: string | null;
}

export interface INewsSummary {
  slug: string;
  title: string;
  date: string;
  lead: string;
  cover: INewsImage;
}

interface IEmbeddedAsset extends INewsImage {
  sys: { id: string };
}

interface IEmbeddedGallery {
  __typename: "NewsGallery";
  sys: { id: string };
  imagesCollection: { items: INewsImage[] };
}

export interface INewsArticle extends INewsSummary {
  author: string | null;
  body: {
    json: RichTextDocument;
    links: {
      assets: { block: IEmbeddedAsset[] };
      entries: {
        block: (
          | IEmbeddedGallery
          | { __typename: string; sys: { id: string } }
        )[];
      };
    };
  };
}

const IMAGE_FIELDS = "url width height title description";

const SUMMARY_FIELDS = `
  slug
  title
  date
  lead
  cover { ${IMAGE_FIELDS} }
`;

const NEWS_LIST_QUERY = `
  query NEWS_LIST_QUERY($preview: Boolean, $locale: String) {
    newsArticleCollection(preview: $preview, locale: $locale, order: date_DESC, limit: 200) {
      items { ${SUMMARY_FIELDS} }
    }
  }
`;

const NEWS_ARTICLE_QUERY = `
  query NEWS_ARTICLE_QUERY($preview: Boolean, $locale: String, $slug: String) {
    newsArticleCollection(preview: $preview, locale: $locale, where: { slug: $slug }, limit: 1) {
      items {
        ${SUMMARY_FIELDS}
        author
        body {
          json
          links {
            assets { block { sys { id } ${IMAGE_FIELDS} } }
            entries {
              block {
                __typename
                sys { id }
                ... on NewsGallery {
                  imagesCollection(limit: 4) { items { ${IMAGE_FIELDS} } }
                }
              }
            }
          }
        }
      }
    }
  }
`;

/** Todas as notícias, da mais recente para a mais antiga. */
export const getNewsList = async (locale: Locale): Promise<INewsSummary[]> => {
  const { newsArticleCollection } = await getContent<{
    newsArticleCollection: { items: INewsSummary[] };
  }>(NEWS_LIST_QUERY, { locale });

  return newsArticleCollection.items;
};

export const getNewsArticle = async (
  slug: string,
  locale: Locale,
): Promise<INewsArticle | undefined> => {
  const { newsArticleCollection } = await getContent<{
    newsArticleCollection: { items: INewsArticle[] };
  }>(NEWS_ARTICLE_QUERY, { slug, locale });

  return newsArticleCollection.items[0];
};

/**
 * "15 de dezembro de 2026" / "December 15, 2026". A data do Contentful é
 * só o dia (meia-noite UTC), por isso o fuso fixo em UTC.
 */
export const formatNewsDate = (date: string, locale: Locale): string =>
  new Intl.DateTimeFormat(locale === "en" ? "en-US" : "pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));

const countWords = (node: { value?: string; content?: unknown[] }): number =>
  (node.value?.split(/\s+/).filter(Boolean).length ?? 0) +
  (node.content ?? []).reduce<number>(
    (total, child) => total + countWords(child as typeof node),
    0,
  );

/** Minutos de leitura a 200 palavras por minuto (mesma conta do design). */
export const readingMinutes = (body: RichTextDocument): number =>
  Math.max(1, Math.round(countWords(body) / 200));

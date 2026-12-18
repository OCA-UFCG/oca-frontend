import type { Metadata } from "next";
import Template from "@/templates/hubTemplate";
import type { INewsCardItem } from "@/components/News/NewsCard";
import { Title } from "@/components/Redesign/styles";
import { NewsHero } from "./styles";
import { type LocaleParams } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { REVALIDATE } from "@/utils/constants";
import { formatNewsDate, getNewsList } from "@/utils/news";
import NewsBrowser from "./NewsBrowser";

export const revalidate = REVALIDATE;

export const generateMetadata = ({ params }: LocaleParams): Metadata => {
  const { title, intro } = getDictionary(params.lang).newsPage;

  return { title, description: intro };
};

export default async function News({ params }: LocaleParams) {
  const { newsPage: t, newsCard } = getDictionary(params.lang);
  const items: INewsCardItem[] = (await getNewsList(params.lang)).map(
    ({ slug, title, lead, date, cover }) => ({
      slug,
      title,
      lead,
      date,
      formattedDate: formatNewsDate(date, params.lang),
      cover: { url: cover.url, title: cover.title },
    }),
  );

  return (
    <Template compact>
      <NewsHero $blob="/redesign/blob-bege-noticias.svg">
        <Title>{t.title}</Title>
        <p>{t.intro}</p>
      </NewsHero>

      <NewsBrowser items={items} locale={params.lang} t={t} card={newsCard} />
    </Template>
  );
}

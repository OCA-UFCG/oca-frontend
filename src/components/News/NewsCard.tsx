import Image from "next/image";
import { MdArrowForward, MdCalendarMonth } from "react-icons/md";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { INSTAGRAM_ARTICLE } from "./imageFocus";
import { contentfulImage } from "@/utils/contentfulImage";
import {
  Card,
  Content,
  Picture,
  ReadLink,
  type NewsCardLayout,
} from "./NewsCard.styles";

/** Dados de um card, já com a data formatada no idioma da página. */
export interface INewsCardItem {
  slug: string;
  title: string;
  lead: string;
  date: string;
  formattedDate: string;
  cover: { url: string; title: string | null };
}

const IMAGE_WIDTH: Record<NewsCardLayout, number> = {
  large: 1280,
  grid: 820,
  horizontal: 640,
};

const NewsCard = ({
  news: { slug, title, lead, date, formattedDate, cover },
  locale,
  t,
  layout = "grid",
}: {
  news: INewsCardItem;
  locale: Locale;
  t: Dictionary["newsCard"];
  layout?: NewsCardLayout;
}) => {
  const Heading = layout === "grid" ? "h3" : "h2";

  return (
    <Card $layout={layout}>
      <Picture $layout={layout} $focusLeft={slug === INSTAGRAM_ARTICLE}>
        <Image
          src={contentfulImage(cover.url, IMAGE_WIDTH[layout])}
          alt={cover.title ?? ""}
          fill
          sizes="(max-width: 1000px) 100vw, 640px"
        />
      </Picture>
      <Content $layout={layout}>
        <time dateTime={date.slice(0, 10)}>
          <MdCalendarMonth size={20} aria-label={t.date} />
          {formattedDate}
        </time>
        <Heading>{title}</Heading>
        <p>{lead}</p>
        <ReadLink
          href={localizePath(`/noticias/${slug}`, locale)}
          aria-label={`${t.read}: ${title}`}
        >
          {t.read} <MdArrowForward size={16} aria-hidden />
        </ReadLink>
      </Content>
    </Card>
  );
};

export default NewsCard;

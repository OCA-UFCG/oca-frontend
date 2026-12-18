"use client";

import { useMemo, useRef, useState } from "react";
import { MdChevronLeft, MdChevronRight, MdSearch } from "react-icons/md";
import NewsCard, { type INewsCardItem } from "@/components/News/NewsCard";
import { Heading } from "@/components/Redesign/styles";
import { interpolate, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  Empty,
  Featured,
  Filters,
  Grid,
  Pagination,
  Search,
  Section,
  Top,
} from "./styles";

const FEATURED = 3;
const PAGE_SIZE = 6;

// Busca sem diferenciar maiúsculas nem acentos ("acao" acha "ação").
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Busca, destaques, grade e paginação da página de notícias. */
const NewsBrowser = ({
  items,
  locale,
  t,
  card,
}: {
  items: INewsCardItem[];
  locale: Locale;
  t: Dictionary["newsPage"];
  card: Dictionary["newsCard"];
}) => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLUListElement>(null);

  const searching = query.trim() !== "";
  const results = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);

    return items.filter((item) => {
      const text = normalize(`${item.title} ${item.lead}`);

      return terms.every((term) => text.includes(term));
    });
  }, [items, query]);

  const featured = searching ? [] : results.slice(0, FEATURED);
  const rest = searching ? results : results.slice(FEATURED);
  const pages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = rest.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const count =
    results.length === 1
      ? t.countOne
      : interpolate(t.countMany, { count: String(results.length) });

  const goTo = (target: number) => {
    setPage(target);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Filters as="div">
        <Search>
          <input
            type="search"
            value={query}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchLabel}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
          <MdSearch size={16} aria-hidden />
        </Search>
      </Filters>

      {featured.length > 0 && (
        <Section aria-label={t.featured}>
          <Featured>
            {featured.map((news, i) => (
              <li key={news.slug}>
                <NewsCard
                  news={news}
                  locale={locale}
                  t={card}
                  layout={i === 0 ? "large" : "horizontal"}
                />
              </li>
            ))}
          </Featured>
        </Section>
      )}

      {!searching && items.length === 0 && (
        <Section as="div">
          <Empty>{t.empty}</Empty>
        </Section>
      )}

      {(searching || rest.length > 0) && (
        <Section>
          <Top>
            <Heading>{searching ? t.results : t.more}</Heading>
            <span aria-live="polite">{count}</span>
          </Top>

          {visible.length === 0 ? (
            <Empty>{t.empty}</Empty>
          ) : (
            <Grid ref={gridRef}>
              {visible.map((news) => (
                <li key={news.slug}>
                  <NewsCard news={news} locale={locale} t={card} />
                </li>
              ))}
            </Grid>
          )}

          {pages > 1 && (
            <Pagination aria-label={t.pagination}>
              <ul>
                <li>
                  <button
                    type="button"
                    data-step
                    disabled={current === 1}
                    onClick={() => goTo(current - 1)}
                  >
                    <MdChevronLeft size={16} aria-hidden /> {t.previous}
                  </button>
                </li>
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <li key={n}>
                    <button
                      type="button"
                      aria-label={interpolate(t.page, { page: String(n) })}
                      aria-current={n === current ? "page" : undefined}
                      onClick={() => goTo(n)}
                    >
                      {n}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    data-step
                    disabled={current === pages}
                    onClick={() => goTo(current + 1)}
                  >
                    {t.next} <MdChevronRight size={16} aria-hidden />
                  </button>
                </li>
              </ul>
            </Pagination>
          )}
        </Section>
      )}
    </>
  );
};

export default NewsBrowser;

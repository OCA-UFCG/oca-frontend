import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuCalendarDays, LuTag } from "react-icons/lu";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLatestInstagramPosts } from "@/lib/instagram";
import { IProject } from "@/utils/projects";
import { INSTAGRAM_POSTS, INSTAGRAM_URL, PARTNERS } from "@/utils/constants";
import {
  CardBody,
  CardFooter,
  Cover,
  Logos,
  Posts,
  SparkleSvg,
} from "./styles";

interface GridPost {
  key: string;
  src: string;
  href: string;
  alt: string;
}

// Posts fixos do repositório: reserva para quando não há token ou a API falha.
const fixedPosts = (count: number, locale: Locale): GridPost[] =>
  Array.from({ length: count }, (_, i) => {
    const { id, src } = INSTAGRAM_POSTS[i % INSTAGRAM_POSTS.length];

    return {
      key: `${id}-${i}`,
      src,
      href: INSTAGRAM_URL,
      alt: getDictionary(locale).instagram[id],
    };
  });

// Últimos posts do @oca.ufcg (src/lib/instagram.ts); se vierem menos que `count`,
// completa com os fixos para a grade nunca ficar vazia.
export const InstagramGrid = async ({
  count,
  locale,
}: {
  count: number;
  locale: Locale;
}) => {
  const latest: GridPost[] = (await getLatestInstagramPosts(count)).map(
    (post) => ({
      key: post.id,
      src: post.imageUrl,
      href: post.permalink,
      alt: post.alt,
    }),
  );
  const posts = [...latest, ...fixedPosts(count - latest.length, locale)];

  return (
    <Posts>
      {posts.map(({ key, src, href, alt }) => (
        <a key={key} href={href} target="_blank" rel="noopener noreferrer">
          <Image src={src} alt={alt} fill sizes="200px" />
        </a>
      ))}
    </Posts>
  );
};

// Sem `names`, mostra todos os parceiros do OCA.
export const PartnerLogos = ({ names }: { names?: string[] }) => (
  <Logos>
    {PARTNERS.filter(({ name }) => !names || names.includes(name)).map(
      ({ name, img, w, h }) => (
        <li key={name}>
          <Image src={img} alt={name} width={w} height={h} />
        </li>
      ),
    )}
  </Logos>
);

// Estrela de 4 pontas do design; `floating` = sobre foto, no canto inferior esquerdo.
export const Sparkle = ({
  size,
  floating,
}: {
  size: number;
  floating?: boolean;
}) => (
  <SparkleSvg $size={size} $floating={floating} viewBox="0 0 47 47" aria-hidden>
    <path d="M27.66 19.33 23.5 0l-4.17 19.33L0 23.5l19.33 4.16L23.5 47l4.16-19.34L47 23.5z" />
  </SparkleSvg>
);

export const ProjectCard = ({
  project: { slug, name, status, period, partners, summary, image, platform },
  locale,
}: {
  project: IProject;
  locale: Locale;
}) => {
  const t = getDictionary(locale).projectCard;

  return (
    <li>
      <Cover>
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 1000px) 300px, 420px"
        />
        <div>
          <span data-status>{status}</span>
          {platform && <span>{t.platform}</span>}
        </div>
        <h3>{name}</h3>
      </Cover>
      <CardBody>
        <p>{summary}</p>
        {period && (
          <small>
            <LuCalendarDays size={18} aria-label={t.period} />
            {period}
          </small>
        )}
        <CardFooter>
          <span>
            <LuTag size={16} aria-label={t.partners} />
            {partners.map((partner) => (
              <em key={partner}>{partner}</em>
            ))}
          </span>
          <Link href={localizePath(`/projetos/${slug}`, locale)} data-card>
            {t.learnMore} <LuArrowRight size={16} aria-hidden />
          </Link>
        </CardFooter>
      </CardBody>
    </li>
  );
};

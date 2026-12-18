// Busca os últimos posts do @oca.ufcg pela API oficial do Instagram ("Instagram API with
// Instagram Login", graph.instagram.com). A API aberta antiga (Basic Display) foi desligada
// em 12/2024; esta exige conta Profissional e um token de longa duração (vale 60 dias).
// O token vem de INSTAGRAM_ACCESS_TOKEN, passado no build pelos workflows de deploy.

const INSTAGRAM_MEDIA_URL = "https://graph.instagram.com/me/media";
const MEDIA_FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink";

// PERF: a home fica estática e é refeita no máximo 1x por hora. Isso também evita
// mostrar imagem quebrada: as URLs de imagem do Instagram expiram depois de alguns dias.
const REVALIDATE_SECONDS = 60 * 60;

const ALT_MAX_LENGTH = 120;

export interface InstagramPost {
  id: string;
  imageUrl: string;
  permalink: string;
  alt: string;
}

interface InstagramMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
}

export type InstagramFetcher = (url: string) => Promise<Response>;

const defaultFetcher: InstagramFetcher = (url) =>
  fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });

// Vídeo (Reels) não tem imagem em media_url; a capa vem em thumbnail_url.
const imageOf = (media: InstagramMedia) =>
  media.media_type === "VIDEO" ? media.thumbnail_url : media.media_url;

const altOf = (caption?: string) => {
  const text = (caption ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "Post do Instagram do OCA";

  return text.length > ALT_MAX_LENGTH
    ? `${text.slice(0, ALT_MAX_LENGTH - 1)}…`
    : text;
};

export const toInstagramPosts = (media: InstagramMedia[]): InstagramPost[] =>
  media.flatMap((item) => {
    const imageUrl = imageOf(item);
    if (!imageUrl) return [];

    return [
      {
        id: item.id,
        imageUrl,
        permalink: item.permalink,
        alt: altOf(item.caption),
      },
    ];
  });

/**
 * Lê os `limit` posts mais recentes da conta dona do token.
 * Ex.: `await fetchInstagramPosts({ accessToken, limit: 3 })`
 */
export async function fetchInstagramPosts({
  accessToken,
  limit,
  fetcher = defaultFetcher,
}: {
  accessToken: string;
  limit: number;
  fetcher?: InstagramFetcher;
}): Promise<InstagramPost[]> {
  const url = `${INSTAGRAM_MEDIA_URL}?fields=${MEDIA_FIELDS}&limit=${limit}&access_token=${encodeURIComponent(accessToken)}`;
  const response = await fetcher(url);
  if (!response.ok) {
    throw new Error(
      `Instagram media request failed with status ${response.status}; expected 200 with { data: InstagramMedia[] }.`,
    );
  }
  const body: { data?: InstagramMedia[] } = await response.json();

  return toInstagramPosts(body.data ?? []).slice(0, limit);
}

/**
 * Versão tolerante para as páginas: sem token ou com erro, devolve [] e a página
 * mostra os posts fixos. Um token vencido não pode derrubar a home.
 * Ex.: `const posts = await getLatestInstagramPosts(3)`
 */
export async function getLatestInstagramPosts(
  limit: number,
  accessToken = process.env.INSTAGRAM_ACCESS_TOKEN,
  fetcher?: InstagramFetcher,
): Promise<InstagramPost[]> {
  if (!accessToken) return [];

  try {
    return await fetchInstagramPosts({ accessToken, limit, fetcher });
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "instagram_posts_fallback",
        message: error instanceof Error ? error.message : String(error),
      }),
    );

    return [];
  }
}

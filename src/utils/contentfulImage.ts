// Fica fora de news.ts para componentes de cliente usarem sem levar junto o
// cliente do Contentful.

/**
 * URL de imagem do Contentful redimensionada (o next/image do site não
 * otimiza imagens). Fotos grandes chegam a 4096 px.
 * @example contentfulImage(cover.url, 1280)
 */
export const contentfulImage = (url: string, width: number): string =>
  `${url}?w=${width}&fm=webp&q=80`;

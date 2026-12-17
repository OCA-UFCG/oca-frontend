import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE } from "@/i18n/config";

/**
 * O português não tem prefixo na URL, mas as páginas vivem em
 * src/app/(site)/[lang]. Aqui /projetos vira, por dentro, /pt-BR/projetos;
 * /en/... já casa com o segmento [lang] e passa direto.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  // Quem digitar /pt-BR/... vai para a URL sem prefixo, a única oficial.
  const defaultPrefix = `/${DEFAULT_LOCALE}`;

  if (pathname === defaultPrefix || pathname.startsWith(`${defaultPrefix}/`)) {
    const url = request.nextUrl.clone();

    url.pathname = pathname.slice(defaultPrefix.length) || "/";

    return NextResponse.redirect(url);
  }

  return NextResponse.rewrite(
    new URL(`${defaultPrefix}${pathname}${search}`, request.url),
  );
}

// Fora do [lang]: api, croqui (outro layout raiz), health, arquivos internos
// do Next e qualquer caminho com extensão (public/, robots.txt, sitemap.xml).
export const config = {
  matcher: ["/((?!api|_next|croqui|health|.*\\..*).*)"],
};

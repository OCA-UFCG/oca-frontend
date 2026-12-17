import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";

import { Providers } from "@/app/Providers";
import { LOCALES, type LocaleParams } from "@/i18n/config";
import { getCommonDictionary, getDictionary } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/i18n/LocaleProvider";

const NEXT_PUBLIC_GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
const inter = Inter({ subsets: ["latin"] });

// Só os idiomas de LOCALES existem: /xx/... cai no 404 em vez de renderizar
// a página com um idioma inventado.
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export const generateMetadata = ({ params }: LocaleParams): Metadata => {
  const { title, description } = getDictionary(params.lang).meta;

  return { title, description };
};

export default function RootLayout({
  children,
  params,
}: Readonly<LocaleParams & { children: React.ReactNode }>) {
  return (
    <html lang={params.lang} className={inter.className}>
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <body>
        <LocaleProvider
          locale={params.lang}
          t={getCommonDictionary(params.lang)}
        >
          <Providers>{children}</Providers>
        </LocaleProvider>
      </body>

      <GoogleAnalytics gaId={NEXT_PUBLIC_GA_ID} />
    </html>
  );
}

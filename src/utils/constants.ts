import {
  IEEInfo,
  IOCAChannel,
  ISections,
  INews,
  IContactStatus,
  ISection,
} from "./interfaces";
import { PROJECTS } from "./projects";

// O build de produção pode herdar o .env local no Docker.
export const CONTENTFUL_PREVIEW =
  process.env.NODE_ENV === "development" &&
  Boolean(process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW);

export const REVALIDATE = CONTENTFUL_PREVIEW ? 60 : 3600;

export const SITE_URL = "https://oca.ufcg.edu.br"; // domínio oficial (oca.lsd redireciona pra cá)

export const INSTAGRAM_URL = "https://www.instagram.com/oca.ufcg/";

export const WHATSAPP_URL =
  "https://whatsapp.com/channel/0029VbDuPJBBlHpjxtUs9B2W";

export const channels: IOCAChannel[] = [
  {
    name: "Instagram",
    href: INSTAGRAM_URL,
    icon: "/redesign/instagram.svg",
  },
  {
    name: "WhatsApp",
    href: WHATSAPP_URL,
    icon: "/redesign/whatsapp.svg",
  },
];

export const CONTACT_EMAIL = "obs.caatinga@gmail.com";

// ponytail: posts fixos no repositório; trocar pelos 6 mais recentes quando a OCA mandar
// O texto alternativo de cada post fica em "instagram" nos dicionários de src/i18n, pelo id.
export const INSTAGRAM_POSTS = [
  { id: "instagram-1", src: "/redesign/instagram-1.jpg" },
  { id: "instagram-2", src: "/redesign/instagram-2.jpg" },
  { id: "instagram-3", src: "/redesign/instagram-3.jpg" },
] as const;

export const PARTNERS = [
  { name: "Sudene", img: "/redesign/parceiro-sudene.png", w: 744, h: 420 },
  {
    name: "Governo Federal",
    img: "/redesign/parceiro-govbr.png",
    w: 748,
    h: 268,
  },
  { name: "UFCG", img: "/redesign/parceiro-ufcg.png", w: 156, h: 158 },
  { name: "MMA", img: "/redesign/parceiro-mma.png", w: 552, h: 122 },
  { name: "FAO", img: "/redesign/parceiro-fao.png", w: 567, h: 158 },
  { name: "SEMAS-PE", img: "/redesign/parceiro-semas-pe.png", w: 517, h: 114 },
];

// Páginas fora do menu principal, linkadas só no rodapé.
// navKey aponta o texto em src/i18n/dictionaries/*.json; name fica como o
// rótulo em português, usado quando não há navKey (nomes de projeto).
export const footerLinks: ISection[] = [
  { name: "Equipe", navKey: "team", path: "/team" },
  { name: "Colaboradores", navKey: "collab", path: "/collab" },
  { name: "Infraestrutura", navKey: "infra", path: "/infra" },
  { name: "FAQ", navKey: "faq", path: "/faq" },
  { name: "Croqui", navKey: "croqui", path: "/croqui" },
];

export const sections: ISections = {
  home: { name: "Início", navKey: "home", path: "/" },
  projects: {
    name: "Projetos",
    navKey: "projects",
    path: "/projetos",
    children: {
      all: {
        name: "Todos os projetos",
        navKey: "allProjects",
        path: "/projetos",
      },
      ...Object.fromEntries(
        PROJECTS.map(({ slug, name, menu }) => [
          slug,
          {
            name: menu ?? name,
            projectSlug: slug,
            path: `/projetos/${slug}`,
          },
        ]),
      ),
    },
  },
  research: { name: "Pesquisa", navKey: "research", path: "/pesquisa" },
  about: { name: "Sobre", navKey: "about", path: "/about" },
  news: { name: "Notícias", navKey: "news", path: "/noticias" },
  contact: { name: "Contato", navKey: "contact", path: "/contact-us" },
};

export const defaultEEInfo: IEEInfo = {
  id: "",
  name: "--",
  description: "--",
  imageData: {
    general: {
      default: true,
      imageId: "",
      imageParams: [
        { color: "#white", label: "" },
        { color: "#black", label: "" },
      ],
    },
  },
  measurementUnit: "classes",
  poster: "/defaultMapsPoster.png",
  minScale: 0,
  maxScale: 1,
  type: "default",
};

export const defaultNews: INews[] = [
  {
    fields: {
      thumb: {
        fields: {
          file: {
            url: "images.ctfassets.net/49yodhe2mply/McQyDnf53teKZFqK3C1Fs/e9fcd5be9a16f0883a3e6b5f5c11f08d/Frame_214.png",
          },
        },
      },
      url: "https://www.instagram.com/observatorio.caatinga?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      title: "Observatório da Caatinga",
    },
  },
];

// Ícone de cada estado do botão do formulário de contato; o texto fica em
// "contactForm.status" nos dicionários de src/i18n.
export const contactStatus: IContactStatus = {
  success: { icon: "check" },
  error: { icon: "retry" },
  loading: { icon: "loading", animation: "spin" },
  default: { icon: "send" },
};

export const MAP_TIFF_STYLE =
  "https://api.maptiler.com/maps/basic-v2/style.json?key=71L2QPZ0FHRofxg3QtVC";
export const MAP_TIFF_BRAZIL_STATES =
  "https://raw.githubusercontent.com/OCA-UFCG/oca-metadata/main/mapMetadata/brazil-states.geojson";
export const MAP_TIFF_BRAZIL_CITIES =
  "https://raw.githubusercontent.com/OCA-UFCG/oca-metadata/main/mapMetadata/cities.min.json";

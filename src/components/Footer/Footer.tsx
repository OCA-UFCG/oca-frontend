"use client";

import Image from "next/image";
import { localizePath } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import {
  CONTACT_EMAIL,
  channels,
  footerLinks,
  sections,
} from "@/utils/constants";
import {
  Bottom,
  Divider,
  Extra,
  Logos,
  NavLink,
  NavList,
  OcaLogo,
  Social,
  Top,
  Wrapper,
} from "./Footer.styles";
import { ISection } from "@/utils/interfaces";

const Footer = () => {
  const { locale, t } = useLocale();
  const label = ({ navKey, name }: ISection) => (navKey ? t.nav[navKey] : name);

  return (
    <Wrapper>
      <Top>
        <Logos>
          <Image
            src="/redesign/logo-ufcg-branco.svg"
            alt={t.footer.ufcgLogoAlt}
            width={241}
            height={76}
          />
          <OcaLogo src="/oca_logan.svg" alt="OCA" width={149} height={76} />
        </Logos>

        <NavList>
          {Object.entries(sections).map(([key, item]) => (
            <li key={key}>
              <NavLink href={item.path ? localizePath(item.path, locale) : "#"}>
                {label(item)}
              </NavLink>
            </li>
          ))}
        </NavList>

        <Social>
          {channels.map(({ name, href, icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={name}
            >
              <Image src={icon} alt={name} width={44} height={44} />
            </a>
          ))}
        </Social>
      </Top>

      <Extra aria-label={t.footer.morePages}>
        {footerLinks.map((item) => (
          <li key={item.path}>
            <NavLink href={localizePath(item.path ?? "/", locale)}>
              {label(item)}
            </NavLink>
          </li>
        ))}
      </Extra>

      <Divider />

      <Bottom>
        <p>
          © {new Date().getFullYear()} {t.footer.copyright}
        </p>
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </Bottom>
    </Wrapper>
  );
};

export default Footer;

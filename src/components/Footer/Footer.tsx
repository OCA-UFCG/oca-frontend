"use client";

import { Fragment } from "react";
import Image from "next/image";
import { localizePath } from "@/i18n/config";
import { useLocale, useSectionLabel } from "@/i18n/LocaleProvider";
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

const Footer = ({ compact = false }: { compact?: boolean }) => {
  const { locale, t } = useLocale();
  const label = useSectionLabel();

  const extraLinks = (
    <Extra aria-label={t.footer.morePages}>
      {footerLinks.map((item) => (
        <li key={item.path}>
          <NavLink href={localizePath(item.path ?? "/", locale)}>
            {label(item)}
          </NavLink>
        </li>
      ))}
    </Extra>
  );

  return (
    <Wrapper>
      <Top $compact={compact}>
        <Logos>
          <Image
            src="/redesign/logo-ufcg-branco.svg"
            alt={t.footer.ufcgLogoAlt}
            width={241}
            height={76}
          />
          <OcaLogo src="/oca_logan.svg" alt="OCA" width={149} height={76} />
        </Logos>

        <div>
          <NavList>
            {Object.entries(sections).map(([key, item]) => (
              <Fragment key={key}>
                {compact && key === "research" && (
                  <li>
                    <NavLink href={localizePath("/map", locale)}>
                      {t.nav.data}
                    </NavLink>
                  </li>
                )}
                <li>
                  <NavLink
                    href={item.path ? localizePath(item.path, locale) : "#"}
                  >
                    {label(item)}
                  </NavLink>
                </li>
              </Fragment>
            ))}
          </NavList>
          {compact && extraLinks}
        </div>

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

      {!compact && extraLinks}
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

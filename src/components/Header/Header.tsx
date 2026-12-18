"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MdKeyboardArrowDown, MdMenu, MdClose } from "react-icons/md";
import { LOCALES, localizePath, stripLocale } from "@/i18n/config";
import { useLocale, useSectionLabel } from "@/i18n/LocaleProvider";
import { sections } from "@/utils/constants";
import { ISection } from "@/utils/interfaces";
import {
  Bar,
  Lang,
  LangItem,
  LangMenu,
  LangOption,
  LogoImage,
  MenuButton,
  NavItem,
  NavLink,
  NavList,
  Submenu,
  SubmenuLink,
} from "./Header.styles";

const isActive = (pathname: string, { path, children }: ISection): boolean =>
  (path === "/" ? pathname === "/" : !!path && pathname.startsWith(path)) ||
  Object.values(children ?? {}).some((child) => isActive(pathname, child));

const Header = ({ compact = false }: { compact?: boolean }) => {
  const { locale, t } = useLocale();

  // Caminho sem o /en: é o que se compara com os paths de constants.ts.
  const pathname = stripLocale(usePathname());
  const [open, setOpen] = useState(false);
  const label = useSectionLabel();

  return (
    <Bar $compact={compact} $overlay={pathname === "/"}>
      <MenuButton
        type="button"
        aria-label={open ? t.header.closeMenu : t.header.openMenu}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <MdClose size={20} /> : <MdMenu size={20} />}
      </MenuButton>

      <Link href={localizePath("/", locale)}>
        <LogoImage
          src="/oca_logan.svg"
          alt="OCA"
          width={140}
          height={71}
          priority
        />
      </Link>

      <NavList $open={open}>
        {Object.entries(sections).map(([key, item]) => (
          <NavItem key={key}>
            <NavLink
              href={item.path ? localizePath(item.path, locale) : "#"}
              $active={isActive(pathname, item)}
              aria-current={isActive(pathname, item) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label(item)}
              {item.children && <MdKeyboardArrowDown size={16} />}
            </NavLink>
            {item.children && (
              <Submenu>
                {Object.entries(item.children).map(([childKey, child]) => (
                  <li key={childKey}>
                    <SubmenuLink
                      href={child.path ? localizePath(child.path, locale) : "#"}
                      onClick={() => setOpen(false)}
                    >
                      {label(child)}
                    </SubmenuLink>
                  </li>
                ))}
              </Submenu>
            )}
          </NavItem>
        ))}
        <LangItem>
          <Lang type="button" aria-label={t.header.language}>
            {t.header.languageShort}{" "}
            <MdKeyboardArrowDown size={16} aria-hidden />
          </Lang>
          <LangMenu>
            {LOCALES.map((option) => (
              <li key={option}>
                <LangOption
                  href={localizePath(pathname, option)}
                  hrefLang={option}
                  lang={option}
                  aria-current={option === locale ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {t.languages[option]}
                </LangOption>
              </li>
            ))}
          </LangMenu>
        </LangItem>
      </NavList>
    </Bar>
  );
};

export default Header;

import styled from "styled-components";
import Link from "next/link";
import Image from "next/image";

const MOBILE = "max-width: 1000px";

export const Wrapper = styled.footer`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  margin-top: auto;
  padding: 48px 80px;
  box-sizing: border-box;
  background-color: ${({ theme }) => theme.colors["v-950"]};

  @media (${MOBILE}) {
    padding: 40px 24px;
  }
`;

// Menu no centro da página, alinhado com a linha de baixo. Em telas largas fica
// entre os logos e o Instagram; em telas médias desce para uma linha própria.
export const Top = styled.div<{ $compact: boolean }>`
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    "logos social"
    "nav nav";
  align-items: center;
  gap: 24px;

  > :nth-child(1) {
    grid-area: logos;
  }

  > :nth-child(2) {
    grid-area: nav;
    display: grid;
    gap: 12px;
  }

  > :nth-child(3) {
    grid-area: social;
    justify-self: end;
  }

  @media (min-width: ${({ $compact }) => ($compact ? 1300 : 1480)}px) {
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: "logos nav social";
    ${({ $compact }) =>
      $compact &&
      `
      > :nth-child(1) img { height: 50px; }
      > :nth-child(2) { gap: 0; }
      ul { gap: 16px; }
      li a { padding-block: 5px; }
    `}
  }

  @media (${MOBILE}) {
    display: flex;
    flex-direction: column;
  }
`;

export const Logos = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;

  img {
    width: auto;
    height: 76px;
  }

  @media (${MOBILE}) {
    img {
      height: 56px;
    }
  }
`;

export const OcaLogo = styled(Image)`
  height: auto;
  filter: brightness(0) invert(1);
`;

export const NavList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px;
  width: auto;
  margin: 0;
  list-style: none;

  li {
    margin: 0;
  }
`;

export const NavLink = styled(Link)`
  display: block;
  padding: 6px 8px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.surface};

  &:hover {
    text-decoration: underline;
  }
`;

export const Social = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  a {
    display: flex;
    transition: opacity 0.2s;
  }

  a:hover {
    opacity: 0.8;
  }
`;

export const Extra = styled(NavList)`
  justify-content: center;
  gap: 8px 24px;

  a {
    font-weight: 500;
    color: ${({ theme }) => theme.colors["primary-disabled"]};
  }
`;

export const Divider = styled.hr`
  width: 100%;
  height: 1px;
  margin: 0;
  border: none;
  background-color: ${({ theme }) => theme.colors["primary-disabled"]};
`;

export const Bottom = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 14px;
  font-weight: 500;
  line-height: 14px;

  p,
  a {
    margin: 0;
    font-weight: 500;
    line-height: inherit;
    text-align: inherit;
    text-decoration: none;
    color: ${({ theme }) => theme.colors.surface};
  }

  @media (${MOBILE}) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    line-height: 20px;
  }
`;

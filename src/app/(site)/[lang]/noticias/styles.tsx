"use client";

import styled from "styled-components";
import { Band, Hero, MOBILE } from "@/components/Redesign/styles";

export const NewsHero = styled(Hero)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 220px;
  padding-block: 40px;
  h1 {
    font-weight: 800;
    line-height: 1;
  }
  p {
    margin-top: 16px;
  }
`;

export const Section = styled(Band)`
  background-color: ${({ theme }) => theme.colors.surface};
  padding-top: 24px;
  padding-bottom: 24px;

  &:last-child {
    padding-bottom: 64px;
  }
`;

export const Filters = styled(Section)`
  padding-top: 32px;
  padding-bottom: 0;
`;

export const Search = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    font: inherit;
    font-size: 14px;
    line-height: 20px;
    color: ${({ theme }) => theme.colors["text-primary"]};
  }

  input::placeholder {
    color: ${({ theme }) => theme.colors["text-primary"]};
  }

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors["text-primary"]};
  }
`;

// Destaque: card grande à esquerda e dois horizontais empilhados à direita.
export const Featured = styled.ul`
  display: grid;
  grid-template-columns: 629fr 627fr;
  grid-template-rows: 1fr 1fr;
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;

  > li {
    margin: 0;
  }

  > li:first-child {
    grid-row: span 2;
  }

  @media (${MOBILE}) {
    grid-template-columns: 1fr;
    grid-template-rows: none;

    > li:first-child {
      grid-row: auto;
    }
  }
`;

export const Top = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;

  h2 {
    margin: 0;
  }

  > span {
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: ${({ theme }) => theme.colors["text-primary"]};
  }
`;

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
  scroll-margin-top: 120px;

  > li {
    margin: 0;
  }

  @media (${MOBILE}) {
    grid-template-columns: 1fr;
  }
`;

export const Empty = styled.p`
  padding: 48px 0;
  font-size: 16px;
  color: ${({ theme }) => theme.colors["text-secondary"]};
`;

export const Pagination = styled.nav`
  display: flex;
  justify-content: center;
  margin-top: 48px;

  ul {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    margin: 0;
  }

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    min-width: 40px;
    height: 40px;
    padding: 0 12px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    color: ${({ theme }) => theme.colors["text-primary"]};
    cursor: pointer;
  }

  button:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.background};
  }

  button[aria-current="page"] {
    background-color: ${({ theme }) => theme.colors.primary};
    color: #fff;
  }

  button[data-step] {
    color: ${({ theme }) => theme.colors.primary};
  }

  button:disabled {
    color: ${({ theme }) => theme.colors["text-muted"]};
    cursor: default;
  }

  svg {
    color: inherit;
  }
`;

"use client";

import Link from "next/link";
import styled, { css } from "styled-components";
import { MOBILE } from "@/components/Redesign/styles";

export type NewsCardLayout = "grid" | "large" | "horizontal";

const clamp = (lines: number) => css`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${lines};
  overflow: hidden;
`;

export const Card = styled.article<{ $layout: NewsCardLayout }>`
  position: relative;
  display: flex;
  flex-direction: ${({ $layout }) =>
    $layout === "horizontal" ? "row" : "column"};
  height: 100%;
  overflow: hidden;
  box-sizing: border-box;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.background};
  text-align: left;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 6px 16px #0000001f;
  }

  @media (${MOBILE}) {
    flex-direction: column;
  }
`;

export const Picture = styled.div<{
  $layout: NewsCardLayout;
  $focusLeft: boolean;
}>`
  position: relative;
  flex-shrink: 0;
  background-color: ${({ theme }) => theme.colors.border};

  ${({ $layout }) =>
    $layout === "horizontal"
      ? css`
          width: min(240px, 39%);
          min-height: 100%;
        `
      : css`
          aspect-ratio: ${$layout === "large" ? "627 / 353" : "409 / 227"};
        `}

  img {
    object-fit: cover;
    object-position: ${({ $focusLeft, $layout }) =>
      $focusLeft && $layout === "horizontal" ? "10% center" : "center"};
  }

  @media (${MOBILE}) {
    img {
      object-position: ${({ $focusLeft }) =>
        $focusLeft ? "left center" : "center"};
    }
    width: auto;
    min-height: 0;
    aspect-ratio: 409 / 227;
  }
`;

export const Content = styled.div<{ $layout: NewsCardLayout }>`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 24px;

  time {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 500;
    line-height: 20px;
    color: ${({ theme }) => theme.colors["text-secondary"]};
  }

  time svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors["text-primary"]};
  }

  h2,
  h3 {
    margin: 0;
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: -0.006em;
    color: ${({ theme }) => theme.colors["text-primary"]};
    ${({ $layout }) => clamp($layout === "large" ? 2 : 3)}
  }

  p {
    flex: 1;
    margin: 0;
    font-size: 14px;
    line-height: 20px;
    text-align: left;
    color: ${({ theme }) => theme.colors["text-primary"]};
    ${({ $layout }) => clamp($layout === "large" ? 2 : 3)}
  }

  ${({ $layout }) =>
    $layout === "horizontal" &&
    css`
      gap: 14.5px;
      h2 {
        font-size: 18px;
        line-height: 28px;
      }
    `}

  @media (${MOBILE}) {
    padding: 20px 16px;

    h2,
    h3 {
      font-size: 20px;
      line-height: 28px;
    }
  }
`;

// O link "Ler notícia" cobre o card inteiro (::after), como nos cards de projeto.
export const ReadLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 8px 16px;
  border-radius: 6px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  text-decoration: none;

  svg {
    color: inherit;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.secondary};
    outline-offset: 2px;
  }
`;

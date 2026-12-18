"use client";

import Link from "next/link";
import styled from "styled-components";
import { Band, MOBILE } from "@/components/Redesign/styles";

export const Header = styled(Band)`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 32px;
  padding-bottom: 24px;
  background-color: ${({ theme }) => theme.colors.surface};

  h1 {
    margin: 0;
    font-size: 48px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.012em;
    color: ${({ theme }) => theme.colors["text-primary"]};
  }

  @media (${MOBILE}) {
    padding-top: 24px;

    h1 {
      font-size: 32px;
      line-height: 1.1;
    }
  }
`;

export const Breadcrumb = styled.nav`
  ol {
    min-height: 36px;
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 14px;
    line-height: 28px;
    color: ${({ theme }) => theme.colors["text-muted"]};
  }

  li {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    white-space: nowrap;
  }

  li:last-child {
    min-width: 0;
    max-width: 330px;
  }

  li:last-child span {
    overflow: hidden;
    text-overflow: ellipsis;
    color: ${({ theme }) => theme.colors["text-primary"]};
  }

  a {
    font-weight: 400;
    color: inherit;
    text-decoration: none;
  }

  a:hover {
    color: ${({ theme }) => theme.colors["text-primary"]};
  }

  svg {
    flex-shrink: 0;
    margin: 0 10px;
    color: inherit;
  }

  @media (${MOBILE}) {
    svg {
      margin: 0 2px;
    }
  }
`;

export const Meta = styled.p`
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  color: ${({ theme }) => theme.colors["text-secondary"]};
`;

export const Lead = styled.p`
  font-size: 20px;
  line-height: 28px;
  color: ${({ theme }) => theme.colors["text-secondary"]};

  @media (${MOBILE}) {
    font-size: 18px;
  }
`;

export const Byline = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
  color: ${({ theme }) => theme.colors["text-primary"]};
`;

export const ShareButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 6px;
  background-color: ${({ theme }) => theme.colors.background};
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;

  svg {
    color: inherit;
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors["secondary-surface"]};
  }
`;

export const Figure = styled.figure<{ $height?: number }>`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;

  > div {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
    aspect-ratio: 1280 / ${({ $height }) => $height ?? 480};
    background-color: ${({ theme }) => theme.colors.border};
  }

  img {
    object-fit: cover;
  }

  figcaption {
    font-size: 14px;
    line-height: 20px;
    color: ${({ theme }) => theme.colors["text-secondary"]};
  }

  @media (${MOBILE}) {
    > div {
      aspect-ratio: 4 / 3;
    }
  }
`;

export const Cover = styled(Band)<{ $focusLeft: boolean }>`
  @media (${MOBILE}) {
    figure img {
      object-position: ${({ $focusLeft }) =>
        $focusLeft ? "left center" : "center"};
    }
  }
  padding-top: 8px;
  padding-bottom: 8px;
  background-color: ${({ theme }) => theme.colors.surface};

  figcaption {
    text-align: center;
  }
`;

export const Gallery = styled.div<{ $landscape: boolean }>`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  figure {
    gap: 8px;
  }

  figure > div {
    aspect-ratio: ${({ $landscape }) => ($landscape ? "632 / 420" : "1")};
  }

  @media (${MOBILE}) {
    grid-template-columns: 1fr;
  }
`;

export const Body = styled(Band)`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-top: 40px;
  padding-bottom: 40px;
  background-color: ${({ theme }) => theme.colors.surface};

  p {
    font-size: 16px;
    line-height: 28px;
    color: ${({ theme }) => theme.colors["text-primary"]};
  }

  h2,
  h3 {
    margin: 0;
    font-weight: 600;
    letter-spacing: -0.0075em;
    color: ${({ theme }) => theme.colors["text-primary"]};
  }

  h2 {
    font-size: 30px;
    line-height: 36px;
  }

  h3 {
    font-size: 24px;
    line-height: 32px;
  }

  blockquote {
    margin: 0;
    padding-left: 24px;
    border-left: 2px solid #efefef;
  }

  blockquote p {
    font-style: italic;
    line-height: 24px;
  }

  ul,
  ol {
    margin: 0;
    padding-left: 24px;
  }

  li p {
    margin: 0;
  }

  hr {
    width: 100%;
    border: 0;
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }

  a {
    font-weight: inherit;
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: underline;
    word-break: break-word;
  }

  @media (${MOBILE}) {
    h2 {
      font-size: 24px;
      line-height: 32px;
    }
  }
`;

export const Related = styled(Band)`
  background-color: ${({ theme }) => theme.colors["secondary-surface"]};

  ul {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    margin: 0;
  }

  @media (${MOBILE}) {
    ul {
      grid-template-columns: 1fr;
    }
  }
`;

export const SeeAll = styled(Link)`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: ${({ theme }) => theme.colors["text-primary"]};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

"use client";

import { useState } from "react";
import { MdShare } from "react-icons/md";
import { ShareButton } from "./styles";

/**
 * Abre o menu de compartilhar do sistema (celular); onde não há, copia o
 * link e avisa por 2 segundos.
 */
const Share = ({
  title,
  label,
  copiedLabel,
}: {
  title: string;
  label: string;
  copiedLabel: string;
}) => {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // Fechar o menu sem compartilhar também cai aqui; nada a fazer.
      }

      return;
    }

    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ShareButton type="button" onClick={share}>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
      <MdShare size={16} aria-hidden />
    </ShareButton>
  );
};

export default Share;

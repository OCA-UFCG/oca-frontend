"use client";

import { FormEvent, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Button } from "@/components/Redesign/styles";
import { Newsletter } from "./styles";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

type Status = "idle" | "sending" | "sent" | "error";

// Idioma do widget do reCAPTCHA; os códigos dele não são os mesmos das URLs.
const RECAPTCHA_LANG: Record<Locale, string> = { "pt-BR": "pt-BR", en: "en" };

// Inscrição no informativo: manda um e-mail pela mesma rota do formulário de
// Contato (/api/mail, com reCAPTCHA). O reCAPTCHA só carrega quando a pessoa
// começa a preencher, para não pesar a Home de quem só está olhando.
// ponytail: inscrições chegam por e-mail; lista de verdade quando houver serviço de newsletter
const NewsletterForm = ({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary["newsletter"];
}) => {
  const [started, setStarted] = useState(false);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const statusText = status === "idle" ? "" : t[status];

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();

    setStatus("sending");

    // INTENTIONAL: o e-mail vai para a equipe do OCA, então a mensagem fica em
    // português nas duas versões do site.
    const response = await fetch("/api/mail", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        message: `Pedido de inscrição no informativo por e-mail do OCA.\n\nNome: ${name}\nE-mail: ${email}`,
        captchaToken: token,
      }),
    }).catch(() => null);

    if (response?.ok) {
      form.reset();
      setToken("");
      setStarted(false);
      setStatus("sent");
    } else {
      setStatus("error");
    }
  };

  return (
    <Newsletter onSubmit={send} onInput={() => setStarted(true)}>
      <input
        type="text"
        name="name"
        placeholder={t.namePlaceholder}
        aria-label={t.nameLabel}
        required
      />
      <input
        type="email"
        name="email"
        placeholder={t.emailPlaceholder}
        aria-label={t.emailLabel}
        required
      />
      {started && (
        <ReCAPTCHA
          sitekey={RECAPTCHA_SITE_KEY}
          hl={RECAPTCHA_LANG[locale]}
          onChange={(value) => setToken(value ?? "")}
          onExpired={() => setToken("")}
        />
      )}
      <Button type="submit" disabled={!token || status === "sending"}>
        {t.submit}
      </Button>
      <span role="status">{statusText}</span>
    </Newsletter>
  );
};

export default NewsletterForm;

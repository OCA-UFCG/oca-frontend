"use client";

import {
  FormularyWrapper,
  FormularyInput,
  FormularyTextArea,
  DinamicButton,
  Icon,
  TextInButton,
} from "./ContactForm.styles";
import { FormEvent, useRef, useState } from "react";
import { contactStatus } from "@/utils/constants";
import { sleep } from "@/utils/functions";
import ReCAPTCHA from "react-google-recaptcha";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

const ContactForm = ({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary["contactForm"];
}) => {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [token, setToken] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sendStatus, setSendStatus] = useState<
    "success" | "error" | "loading" | "default"
  >("default");

  const validateForm = (form: HTMLFormElement) => {
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;
    const isValid =
      name.trim() != "" && email.trim() != "" && message.trim() != "";
    setIsFormValid(isValid);
  };

  const sendEmail = async (event: FormEvent) => {
    setIsLoading(true);
    setSendStatus("loading");

    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
      captchaToken: token,
    };

    const response = await fetch("/api/mail", {
      method: "POST",
      body: JSON.stringify(data),
    });

    setIsLoading(false);

    if (response.ok) {
      setSendStatus("success");
      sleep(4000).then(() => setSendStatus("default"));
      recaptchaRef.current?.reset();
      form.reset();
      setToken("");
      setIsFormValid(false);
    } else {
      setSendStatus("error");
    }
  };

  return (
    <FormularyWrapper
      onSubmit={sendEmail}
      onInput={(e) => validateForm(e.currentTarget)}
    >
      <FormularyInput
        type="text"
        id="name"
        name="name"
        placeholder={t.namePlaceholder}
        aria-label={t.nameLabel}
        required
      />
      <FormularyInput
        type="email"
        id="email"
        name="email"
        placeholder={t.emailPlaceholder}
        aria-label={t.emailLabel}
        required
      />
      <FormularyTextArea
        id="message"
        name="message"
        placeholder={t.messagePlaceholder}
        aria-label={t.messageLabel}
        required
      />
      <ReCAPTCHA
        sitekey={RECAPTCHA_SITE_KEY}
        ref={recaptchaRef}
        hl={locale}
        onChange={(token) => token && setToken(token)}
        onExpired={() => setToken("")}
      />
      <DinamicButton
        type="submit"
        className={sendStatus || "default"}
        $isFormValid={isFormValid && !!token}
        disabled={!isFormValid || !token || isLoading}
      >
        <TextInButton>{t.status[sendStatus]}</TextInButton>
        <Icon
          className={contactStatus[sendStatus].animation || ""}
          id={contactStatus[sendStatus].icon}
          size={19}
        />
      </DinamicButton>
    </FormularyWrapper>
  );
};

export default ContactForm;

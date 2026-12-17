import { LuInstagram, LuMail, LuMap } from "react-icons/lu";
import Template from "@/templates/hubTemplate";
import ContactForm from "@/components/ContactForm/ContactForm";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "@/utils/constants";
import { InstagramGrid } from "@/components/Redesign/Blocks";
import { type LocaleParams } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  Address,
  Channels,
  Column,
  Grid,
  Label,
  Lead,
  MapFrame,
  Value,
} from "./styles";
import {
  ButtonLink,
  Card,
  Heading,
  Hero,
  IconBadge,
  Title,
} from "@/components/Redesign/styles";

const MAP_URL =
  "https://maps.google.com/maps?q=Universidade+Federal+de+Campina+Grande,+Rua+Apr%C3%ADgio+Veloso,+882&z=16&output=embed";

const ContactUsPage = ({ params }: LocaleParams) => {
  const { contact: t, contactForm } = getDictionary(params.lang);

  return (
    <Template>
      <Hero $blob="/redesign/blob-rosa.svg">
        <Title>{t.title}</Title>
        <Lead>{t.intro}</Lead>
      </Hero>

      <Channels>
        <Heading>{t.channelsTitle}</Heading>
        <Grid>
          <Column>
            <Card>
              <Label>{t.email}</Label>
              <Value>
                <IconBadge>
                  <LuMail size={18} aria-hidden />
                </IconBadge>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </Value>
            </Card>
            <Card>
              <Value as="h3">
                <IconBadge>
                  <LuMail size={18} aria-hidden />
                </IconBadge>
                {t.formTitle}
              </Value>
              <ContactForm locale={params.lang} t={contactForm} />
            </Card>
          </Column>

          <Card>
            <Label>{t.instagram}</Label>
            <Value>
              <IconBadge>
                <LuInstagram size={18} aria-hidden />
              </IconBadge>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                @oca.ufcg
              </a>
            </Value>
            <InstagramGrid count={6} locale={params.lang} />
            <ButtonLink
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.follow}
            </ButtonLink>
          </Card>
        </Grid>
      </Channels>

      <Address>
        <Heading>{t.addressTitle}</Heading>
        <Lead>{t.addressText}</Lead>
        <Card>
          <Label>{t.location}</Label>
          <Value>
            <IconBadge>
              <LuMap size={18} aria-hidden />
            </IconBadge>
            UFCG - Rua Aprígio Veloso, 882, Campina Grande (PB)
          </Value>
          <Label>{t.building}</Label>
          <MapFrame
            src={MAP_URL}
            title={t.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Card>
      </Address>
    </Template>
  );
};

export default ContactUsPage;

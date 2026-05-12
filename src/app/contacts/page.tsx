import { Header, Footer, DiscussForm } from "@/widgets";
import type { Metadata } from "next";
import { ContactText, ContactInfo, ContactQuestions, ContactFooterText } from "@/features";
import { splitContactIntroForTypewriter } from "@/features/contact-text/splitContactIntroForTypewriter";
import { getContactPage } from "@/entities/contact";
import styles from "./page.module.scss";

const SITE_TITLE = "Контакты - REDCAT";
const SITE_DESCRIPTION = "Свяжитесь с командой REDCAT и обсудите ваш проект.";

const DEFAULT_META: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

export async function generateMetadata(): Promise<Metadata> {
  const contact = await getContactPage();
  if (!contact) return DEFAULT_META;

  const title = contact.meta_title?.trim();
  const description = contact.meta_description?.trim();

  return {
    title: title || SITE_TITLE,
    description: description || SITE_DESCRIPTION,
  };
}

export default async function ContactsPage() {
  const contact = await getContactPage();

  const rawIntro = contact?.intro_content?.trim();
  const introParts = rawIntro ? splitContactIntroForTypewriter(rawIntro) : null;

  return (
    <>
      <Header />
      <main className={styles.contactsMain}>
        <ContactText
          introFirstSentence={introParts?.first ?? null}
          introRest={introParts?.rest ?? null}
        />
        <ContactInfo
          emailContentHtml={contact?.email_content ?? null}
          telegramContentHtml={contact?.telegram_content ?? null}
        />
        <ContactQuestions hints={contact?.hint_content ?? null} />
        <DiscussForm
          heading="Первый шаг — за вами"
          subheading="Второй — за нами. Ответим в течение 24 часов."
        />
        <ContactFooterText
          quoteImageUrl={contact?.quote_image_url ?? null}
          quoteCaption={contact?.quote_image_caption ?? null}
          quoteHtml={contact?.quote_content ?? null}
        />
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}

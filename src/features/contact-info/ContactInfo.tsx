import styles from "./ContactInfo.module.scss";
import {
  CONTACT_CARDS,
  CONTACT_INFO_HEADING,
  type ContactCardData,
} from "./constants";
import { parseEmailCard, parseTelegramCard } from "./parseContactChannels";

const ContactCard = ({ card }: { card: ContactCardData }) => (
  <div className={styles.card}>
    <div className={styles.cardHeader}>
      {card.icon}
      <h3 className={styles.cardTitle}>{card.title}</h3>
    </div>
    <a href={card.link} className={styles.cardLink}>
      {card.linkText}
    </a>
    <p className={styles.cardDescription}>{card.description}</p>
    <p className={styles.cardResponseTime}>{card.responseTime}</p>
  </div>
);

export interface ContactInfoProps {
  emailContentHtml?: string | null;
  telegramContentHtml?: string | null;
}

export const ContactInfo = ({
  emailContentHtml,
  telegramContentHtml,
}: ContactInfoProps) => {
  const cards: ContactCardData[] = CONTACT_CARDS.map((card) => ({ ...card }));

  const emailTrimmed = emailContentHtml?.trim();
  if (emailTrimmed) {
    const parsed = parseEmailCard(emailTrimmed);
    const emailCard = cards.find((c) => c.id === "email");
    if (emailCard) {
      emailCard.link = parsed.href;
      emailCard.linkText = parsed.text;
    }
  }

  const telegramTrimmed = telegramContentHtml?.trim();
  if (telegramTrimmed) {
    const parsed = parseTelegramCard(telegramTrimmed);
    const tgCard = cards.find((c) => c.id === "telegram");
    if (tgCard) {
      tgCard.link = parsed.href;
      tgCard.linkText = parsed.text;
    }
  }

  return (
    <section className={styles.contactInfo}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{CONTACT_INFO_HEADING}</h2>
        <div className={styles.cards}>
          {cards.map((card) => (
            <ContactCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};

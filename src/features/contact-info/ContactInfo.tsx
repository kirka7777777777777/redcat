import styles from "./ContactInfo.module.scss";
import { CONTACT_CARDS, CONTACT_INFO_HEADING, type ContactCardData } from "./constants";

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

export const ContactInfo = () => {
  return (
    <section className={styles.contactInfo}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{CONTACT_INFO_HEADING}</h2>
        <div className={styles.cards}>
          {CONTACT_CARDS.map((card) => (
            <ContactCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};

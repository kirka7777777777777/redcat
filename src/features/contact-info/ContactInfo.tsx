"use client";

import React from "react";
import styles from "./ContactInfo.module.scss";

export const ContactInfo: React.FC = () => {
  return (
    <section className={styles.contactInfo}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Способы связи</h2>

        <div className={styles.cards}>
          {/* Email карточка */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <svg
                className={styles.cardIcon}
                width="29"
                height="29"
                viewBox="0 0 29 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M20.1156 3.5625C21.708 3.5625 23.2399 4.19187 24.3668 5.32119C25.4949 6.44812 26.1255 7.96813 26.1255 9.55938V18.9406C26.1255 22.2537 23.4299 24.9375 20.1156 24.9375H8.38424C5.06993 24.9375 2.37549 22.2537 2.37549 18.9406V9.55938C2.37549 6.24625 5.05805 3.5625 8.38424 3.5625H20.1156ZM22.0049 11.3287L22.0999 11.2337C22.3837 10.8894 22.3837 10.3906 22.0868 10.0462C21.9217 9.86931 21.6949 9.76125 21.4586 9.7375C21.2092 9.72444 20.9717 9.80875 20.7924 9.975L15.438 14.25C14.7492 14.8212 13.7624 14.8212 13.063 14.25L7.71924 9.975C7.34993 9.70187 6.8393 9.7375 6.53174 10.0581C6.21111 10.3787 6.17549 10.8894 6.44743 11.2456L6.60299 11.4L12.0061 15.6156C12.6711 16.1381 13.4774 16.4231 14.3217 16.4231C15.1637 16.4231 15.9842 16.1381 16.6481 15.6156L22.0049 11.3287Z"
                  fill="currentColor"
                />
              </svg>
              <h3 className={styles.cardTitle}>Email</h3>
            </div>
            <a href="mailto:hello@redcat.dev" className={styles.cardLink}>
              hello@redcat.dev
            </a>
            <p className={styles.cardDescription}>Для быстрого старта диалога, уточнений</p>
            <p className={styles.cardResponseTime}>Время ответа: до 12 часов</p>
          </div>

          {/* Telegram карточка */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <svg
                className={styles.cardIcon}
                width="27"
                height="23"
                viewBox="0 0 27 23"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.6075 9.68982C1.6075 9.68982 13.204 4.80559 17.2258 3.08572C18.7676 2.39784 23.996 0.196408 23.996 0.196408C23.996 0.196408 26.4092 -0.766634 26.2081 1.57228C26.141 2.53542 25.6048 5.9062 25.0686 9.55225C24.2642 14.7117 23.3927 20.3527 23.3927 20.3527C23.3927 20.3527 23.2587 21.935 22.1192 22.2101C20.9797 22.4853 19.1027 21.2471 18.7676 20.9718C18.4994 20.7655 13.7402 17.6698 11.9974 16.1563C11.5282 15.7436 10.9919 14.9181 12.0644 13.955C14.4776 11.6848 17.3599 8.86436 19.1027 7.07576C19.9071 6.2502 20.7115 4.32402 17.3599 6.66293C12.6007 10.0338 7.90847 13.1983 7.90847 13.1983C7.90847 13.1983 6.83594 13.8862 4.82502 13.267C2.814 12.648 0.467894 11.8224 0.467894 11.8224C0.467894 11.8224 -1.14077 10.7905 1.6075 9.68982Z"
                  fill="currentColor"
                />
              </svg>
              <h3 className={styles.cardTitle}>Telegram</h3>
            </div>
            <a href="https://t.me/redcat_support" className={styles.cardLink}>
              @redcat_support
            </a>
            <p className={styles.cardDescription}>Для подробного описания задачи, ТЗ, вложений</p>
            <p className={styles.cardResponseTime}>Время ответа: до 24 часов</p>
          </div>
        </div>
      </div>
    </section>
  );
};

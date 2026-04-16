// src/widgets/service-sidebar/ServiceSidebar.tsx
"use client";

import styles from "./ServiceSidebar.module.scss";

interface SidebarLink {
  title: string;
  time?: string;
  href: string;
}

const sidebarLinks: SidebarLink[] = [
  { title: "ПРИНЦИПЫ", time: "Читать: 2 мин.", href: "#principles" },
  { title: "ПОДХОД", time: "Читать: 3 мин.", href: "#approach" },
  { title: "ПРОЦЕСС РАБОТЫ", time: "Читать: 5 мин.", href: "#process" },
];

// 🔴 Инлайн иконки (чтобы не зависеть от экспортов)
const ArrowLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 19l-7-7 7-7"/>
  </svg>
);

const TelegramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

const VkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 13.292c.14.22.1.398-.07.398h-1.54c-.584 0-.754-.274-1.792-1.324-.912-.94-1.312-1.06-1.524-1.06-.234 0-.3.066-.3.37v1.972c0 .268-.086.424-.412.424-.67 0-2.304-.72-3.182-2.058a10.943 10.943 0 01-1.638-6.08c0-.348.088-.52.38-.52h1.54c.412 0 .538.182.688.598.748 2.186 2.01 4.09 2.53 4.09.196 0 .288-.09.288-.588v-2.28c-.056-1.046-.61-1.134-.61-1.506 0-.172.146-.348.38-.348h2.418c.324 0 .438.17.438.568v3.05c0 .326.144.44.234.44.196 0 .36-.114.72-.514 1.118-1.254 1.91-3.19 1.91-3.19.098-.22.28-.348.57-.348h2.418c.692 0 .84.354.692.84-.29 1.336-3.09 5.284-3.09 5.284-.244.39-.34.56 0 .98.244.34 1.044.99 1.58 1.48.978.89 1.71 1.64 1.92 2.16.21.52-.15.76-.48.76z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const CopyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

export const ServiceSidebar = () => {
  const handleBack = () => {
    window.history.back();
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = "Посмотрите эту услугу REDCAT";
    
    const shareUrls: Record<string, string> = {
      telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      vk: `https://vk.com/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`,
      copy: url,
    };

    if (platform === "copy") {
      navigator.clipboard.writeText(url);
      alert("Ссылка скопирована!");
      return;
    }

    window.open(shareUrls[platform], "_blank", "width=600,height=400");
  };

  return (
    <aside className={styles.sidebar}>
      {/* Кнопка Назад */}
      <button className={styles.backButton} onClick={handleBack}>
        <ArrowLeftIcon />
        <span>НАЗАД</span>
      </button>

      {/* Навигация по разделам */}
      <nav className={styles.navigation}>
        {sidebarLinks.map((link, index) => (
          <a
            key={index}
            href={link.href}
            className={styles.navLink}
          >
            <span className={styles.navTitle}>{link.title}</span>
            {link.time && (
              <span className={styles.navTime}>{link.time}</span>
            )}
          </a>
        ))}
      </nav>

      {/* Поделиться */}
      <div className={styles.shareSection}>
        <span className={styles.shareLabel}>Поделиться:</span>
        <div className={styles.shareButtons}>
          <button
            className={styles.shareButton}
            onClick={() => handleShare("telegram")}
            aria-label="Поделиться в Telegram"
          >
            <TelegramIcon />
          </button>
          <button
            className={styles.shareButton}
            onClick={() => handleShare("vk")}
            aria-label="Поделиться ВКонтакте"
          >
            <VkIcon />
          </button>
          <button
            className={styles.shareButton}
            onClick={() => handleShare("whatsapp")}
            aria-label="Поделиться в WhatsApp"
          >
            <WhatsAppIcon />
          </button>
          <button
            className={styles.shareButton}
            onClick={() => handleShare("copy")}
            aria-label="Копировать ссылку"
          >
            <CopyIcon />
          </button>
        </div>
      </div>
    </aside>
  );
};
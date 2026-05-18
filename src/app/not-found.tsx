import Link from "next/link";
import { Header } from "@/widgets";
import { NAV_LINKS } from "@/widgets/header/config";
import styles from "./not-found.module.scss";

const NOT_FOUND_NAV_LINKS = [
  { label: "главная", href: "/" },
  ...NAV_LINKS,
] as const;

export default function NotFound() {
  return (
    <>
      <Header forceFull />
      <main className={styles.main}>
        <div className={styles.content}>
          <div className={styles.code} aria-hidden>
            <span className={styles.digit}>4</span>
            <span className={styles.zero} />
            <span className={styles.digit}>4</span>
          </div>

          <div className={styles.textBlock}>
            <p className={styles.title}>Кажется, что у нас нет такой страницы.</p>
            <p className={styles.subtitle}>Но есть много другого интересного!</p>
          </div>
        </div>

        <nav className={styles.navSection} aria-label="Навигация по сайту">
          <div className={styles.navLinks}>
            {NOT_FOUND_NAV_LINKS.map(({ label, href }) => (
              <Link key={href} href={href} className={styles.navLink}>
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </main>
    </>
  );
}

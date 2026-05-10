import styles from "./page.module.scss";
import type { Metadata } from "next";
import { Fragment, type FC } from "react";
import { publicImages } from "@/shared/assets";
import { buildStorageUrl } from "@/shared/config";
import { getAboutPage } from "@/entities/about";
import type { DisciplineCardItem } from "@/widgets/discipline-cards";
import { DisciplineCards } from "@/widgets/discipline-cards";
import { QuoteBlock } from "@/features/quote-block";
import { AboutInfo } from "@/features/about-info";
import { Header, Footer, DiscussForm, PracticeCards } from "@/widgets";
import type { PracticeCardsItem } from "@/widgets/practice-cards";

const SITE_TITLE = "О компании - REDCAT";
const SITE_DESCRIPTION =
  "История REDCAT, принципы команды и опыт в цифровых продуктах.";

const DEFAULT_META: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

const DEFAULT_INTRO_SUBTITLE =
  "Или как рыжий кот научил нас\nстроить бизнес, который остаётся.";

const STORY_FALLBACK_HTML = `<p>У меня была рыжая кошка. Одна знакомая сказала: «Рыжие коты в доме привлекают деньги». Я восприняла это как шутку. Но с тех пор — правда или нет — моё благосостояние росло. Я даже начала в шутку говорить: «Это заслуга кота».</p><p>Сейчас её уже нет. Но я решила завести другого «кота» — не настоящего, а цифрового. Того, кто будет помогать не только мне, но и моим клиентам строить продукты, которые приносят стабильный рост, а не краткосрочную вспышку.</p>`;

const DEFAULT_PHILOSOPHY: DisciplineCardItem[] = [
  { title: "в чистом коде", content: "вместо «быстро сдать»" },
  { title: "в живой документации", content: "вместо «PDF в архиве»" },
  { title: "в глубоком анализе", content: "вместо «сделаем как все»" },
];

const DEFAULT_QUOTE =
  "Строй так, чтобы осталось. Работай так, чтобы доверили снова.";

const DEFAULT_WHO_PARAGRAPHS = [
  "Мы — небольшая, но глубоко экспертизная команда предпринимателей, инженеров и аналитиков. Мы не берёмся за «сайтики за 3 дня». Мы выбираем сложные, осмысленные проекты, где можно применить нашу дисциплину и оставить после себя настоящий цифровой актив. Наши клиенты — такие же предприниматели: с капиталом, опытом и нетерпением к хаосу.",
];

const DEFAULT_WHY_HTML = `<p>Я прошла через:</p><ul>
<li>проекты, которые «умирали» через год после запуска,</li>
<li>команды, которые оставляли после себя «чёрные ящики»,</li>
<li>клиентов, которые боялись передавать продукт в инхауз.</li>
</ul><p>Поэтому в REDCAT мы меняем правила игры.</p>`;

const DEFAULT_PRACTICE_ITEMS: PracticeCardsItem[] = [
  {
    title: "ИСТОРИЯ, А НЕ РЕЗЮМЕ",
    description:
      "Мы не пишем «основана в 2020». Мы рассказываем, зачем вообще появился REDCAT и что за этим стоит.",
    imageUrl: null,
  },
  {
    title: "СВЯЗЬ С ЦЕННОСТЯМИ",
    description:
      "Каждое решение — от выбора стека до структуры документации — ведёт к одному: продукт должен жить после нас.",
    imageUrl: null,
  },
  {
    title: "ИСКРЕННОСТЬ, А НЕ МАРКЕТИНГ",
    description:
      "Мы говорим о своих ошибках и провалах. Именно это даёт клиентам понять: мы знаем цену плохого проекта.",
    imageUrl: null,
  },
  {
    title: "МЕТАФОРА, А НЕ МЕМ",
    description:
      "Рыжий кот — не маскот для соцсетей. Это напоминание: удача приходит к тем, кто строит на совесть.",
    imageUrl: null,
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAboutPage();
  if (!about) return DEFAULT_META;

  const title = about.meta_title?.trim();
  const description = about.meta_description?.trim();

  return {
    title: title || SITE_TITLE,
    description: description || SITE_DESCRIPTION,
  };
}

function splitIntroLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitWhoWeAreParagraphs(text: string): string[] {
  return text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export default async function AboutPage() {
  const about = await getAboutPage();

  const introSubtitle = about?.intro_subtitle?.trim() || DEFAULT_INTRO_SUBTITLE;
  const introLines = splitIntroLines(introSubtitle);

  const storyHtml =
    about?.story_content?.trim() || STORY_FALLBACK_HTML;

  const storyImage1 =
    about?.story_image_url?.trim()
      ? buildStorageUrl(about.story_image_url)
      : publicImages.catFlow;
  const storyImage2 =
    about?.story_image_2_url?.trim()
      ? buildStorageUrl(about.story_image_2_url)
      : publicImages.irina;

  const philosophyItems: DisciplineCardItem[] = (() => {
    if (!about?.philosophy_content?.length) return DEFAULT_PHILOSOPHY;
    const items = about.philosophy_content
      .map((i) => ({
        title: i.title?.trim() ?? "",
        content: i.content?.trim() ?? "",
      }))
      .filter((i) => i.title || i.content);
    return items.length > 0 ? items : DEFAULT_PHILOSOPHY;
  })();

  const quoteText = about?.quote_text?.trim() || DEFAULT_QUOTE;

  const whoParagraphs = about?.who_we_are_content?.trim()
    ? splitWhoWeAreParagraphs(about.who_we_are_content)
    : DEFAULT_WHO_PARAGRAPHS;

  const whyHtml =
    about?.why_exactly_content?.trim() || DEFAULT_WHY_HTML;

  const practiceItems: PracticeCardsItem[] = (() => {
    if (!about?.values_content?.length) return DEFAULT_PRACTICE_ITEMS;
    const items = about.values_content.map((v) => ({
      title: v.title?.trim() ?? "",
      description: v.content?.trim() ?? "",
      imageUrl: v.image?.trim() ? buildStorageUrl(v.image) : null,
    }));
    const ok = items.filter((i) => i.title || i.description);
    return ok.length > 0 ? ok : DEFAULT_PRACTICE_ITEMS;
  })();

  return (
    <>
      <Header />
      <main className={styles.aboutMain}>
        <div className={styles.aboutBlock}>
          <h1 className={styles.aboutBlock__title}>О REDCAT</h1>
          <p className={styles.aboutBlock__subtitle}>
            {introLines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </p>

          <div className={styles.avatarsGroup}>
            <FlowerAvatar src={storyImage1} size={200} alt="" />
            <FlowerAvatarStroke
              src={storyImage2}
              size={196}
              alt=""
              stroke="#ffffff"
              strokeWidth={8}
            />
          </div>

          <div className={styles.storyText}>
            <div
              className={styles.storyRichHtml}
              dangerouslySetInnerHTML={{ __html: storyHtml }}
            />
          </div>
        </div>

        <DisciplineCards items={philosophyItems} />
        <QuoteBlock quoteText={quoteText} />
        <AboutInfo
          whoWeAreParagraphs={whoParagraphs}
          whyExactlyHtml={whyHtml}
        />
        <PracticeCards items={practiceItems} />
        <div className={styles.aboutFormWrapper}>
          <DiscussForm
            heading="Первый шаг — за вами"
            subheading="Второй — за нами. Ответим в течение 24 часов."
          />
        </div>
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}

const FlowerAvatar: FC<{ src: string; size?: number; alt?: string }> = ({
  src,
  size = 120,
  alt = "",
}) => {
  const clipId = "flower-cat";

  return (
    <div className={styles.flowerWrapper}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 180 180"
        role="img"
        aria-label={alt}
        style={{ display: "block" }}
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path d="M135 0C159.853 0 180 20.1473 180 45C180 69.8527 159.853 90 135 90C159.853 90 180 110.147 180 135C180 159.853 159.853 180 135 180C110.147 180 90 159.853 90 135C90 159.853 69.8527 180 45 180C20.1473 180 0 159.853 0 135C0 110.147 20.1473 90 45 90C20.1473 90 0 69.8527 0 45C0 20.1473 20.1473 0 45 0C69.8527 0 90 20.1473 90 45C90 20.1473 110.147 0 135 0Z" />
          </clipPath>
        </defs>
        <image
          href={src}
          x="0"
          y="0"
          width="180"
          height="180"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
      </svg>
    </div>
  );
};

const FlowerAvatarStroke: FC<{
  src: string;
  size?: number;
  alt?: string;
  stroke?: string;
  strokeWidth?: number;
}> = ({ src, size = 196, alt = "", stroke = "#ffffff", strokeWidth = 8 }) => {
  const clipId = "flower-irina";
  const d =
    "M98 4C111.878 4 123.693 12.7978 128.187 25.1191C140.077 19.5829 154.655 21.7177 164.469 31.5312C174.282 41.3447 176.415 55.9215 170.88 67.8115C183.202 72.3053 192 84.1215 192 98C192 111.878 183.201 123.693 170.879 128.187C176.415 140.077 174.283 154.655 164.469 164.469C154.655 174.283 140.077 176.415 128.187 170.879C123.693 183.201 111.878 192 98 192C84.1215 192 72.3049 183.202 67.8115 170.879C55.9214 176.415 41.3448 174.282 31.5312 164.469C21.7177 154.655 19.5829 140.077 25.1191 128.187C12.7978 123.693 4 111.878 4 98C4 84.1218 12.7976 72.3055 25.1191 67.8115C19.584 55.9216 21.7179 41.3446 31.5312 31.5312C41.3445 21.718 55.9214 19.5835 67.8115 25.1191C72.3055 12.7976 84.1218 4 98 4Z";

  return (
    <div className={styles.flowerWrapperSecond}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 196 196"
        role="img"
        aria-label={alt}
        style={{ display: "block" }}
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path d={d} />
          </clipPath>
        </defs>
        <image
          href={src}
          x="0"
          y="0"
          width="196"
          height="196"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
        <path
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};

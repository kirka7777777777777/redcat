import React from "react";
import classNames from "classnames";
import styles from "./AboutCard.module.scss";

interface AboutCardProps {
  className?: string;
}

// Компонент цветка-аватара (первый, слева)
const FlowerAvatar: React.FC<{ src: string; size?: number; alt?: string }> = ({
  src,
  size = 120,
  alt = "",
}) => {
  const clipId = "flower-cat"; // Фиксированный ID для гидратации

  return (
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
        x="-120"
        y="-100"
        width="600"
        height="600"
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />
    </svg>
  );
};

// Компонент цветка-аватара (второй, с обводкой)
const FlowerAvatarStroke: React.FC<{
  src: string;
  size?: number;
  alt?: string;
  stroke?: string;
  strokeWidth?: number;
}> = ({ src, size = 196, alt = "", stroke = "#D32808", strokeWidth = 8 }) => {
  const clipId = "flower-irina"; // Фиксированный ID для гидратации

  const d =
    "M98 4C111.878 4 123.693 12.7978 128.187 25.1191C140.077 19.5829 154.655 21.7177 164.469 31.5312C174.282 41.3447 176.415 55.9215 170.88 67.8115C183.202 72.3053 192 84.1215 192 98C192 111.878 183.201 123.693 170.879 128.187C176.415 140.077 174.283 154.655 164.469 164.469C154.655 174.283 140.077 176.415 128.187 170.879C123.693 183.201 111.878 192 98 192C84.1215 192 72.3049 183.202 67.8115 170.879C55.9214 176.415 41.3448 174.282 31.5312 164.469C21.7177 154.655 19.5829 140.077 25.1191 128.187C12.7978 123.693 4 111.878 4 98C4 84.1218 12.7976 72.3055 25.1191 67.8115C19.584 55.9216 21.7179 41.3446 31.5312 31.5312C41.3445 21.718 55.9214 19.5835 67.8115 25.1191C72.3055 12.7976 84.1218 4 98 4Z";

  return (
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
        x="-10"
        y="8"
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
  );
};

export const AboutCard: React.FC<AboutCardProps> = ({ className }) => {
  return (
    <section className={classNames(styles.aboutCard, className)}>
      {/* Декоративные элементы (Rectangle 45 и 46) */}
      <div className={styles.aboutCard__decorationLeft} />
      <div className={styles.aboutCard__decorationRight} />

      {/* Цветок-аватар слева снизу */}
      <div className={styles.flowerWrapper}>
        <FlowerAvatar src="/images/cat_flow.png" size={180} alt="REDCAT story" />
      </div>

      {/* Второй цветок-аватар (чуть правее первого) */}
      <div className={styles.flowerWrapperSecond}>
        <FlowerAvatarStroke
          src="/images/Irina.png"
          size={196}
          alt="Irina"
          stroke="#D32808"
          strokeWidth={8}
        />
      </div>

      {/* Верхний левый текст */}
      <h2 className={styles.aboutCard__title}>REDCAT — не просто название</h2>

      {/* Нижний правый текст */}
      <div className={styles.aboutCard__description}>
        <p className={styles.aboutCard__text}>
          У меня была рыжая кошка. Говорили — такие привлекают удачу. С тех пор мой бизнес рос.
          Теперь её нет, но я создал REDCAT — чтобы помогать и себе, и клиентам строить продукты,
          которые приносят долгосрочное благосостояние. Мы не верим в случайный успех. Мы создаём
          условия, при которых удача становится закономерностью — через дисциплину, чистоту кода и
          глубокое понимание бизнеса.
        </p>
      </div>
    </section>
  );
};

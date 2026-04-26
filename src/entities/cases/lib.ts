import whiteIcon from "@/shared/assets/images/white-icon.svg?url";
import redIcon2 from "@/shared/assets/images/red-icon-2.svg?url";
import pattern1 from "@/shared/assets/images/pattern-1.svg?url";

/**
 * Карта соответствия id бизнес-статуса кейса и иконки бейджа.
 */
export const BUSINESS_STATUS_ICONS: Record<number, string> = {
  5: redIcon2,
  6: pattern1,
  7: whiteIcon,
};

/**
 * Возвращает URL иконки для бизнес-статуса кейса.
 */
export function getBusinessStatusIcon(statusId: number | undefined): string | null {
  if (statusId === undefined) return null;
  return BUSINESS_STATUS_ICONS[statusId] || null;
}

/**
 * Преобразует URL видео в iframe-embed URL для популярных платформ.
 * Если платформа не распознана, возвращает исходный URL.
 */
export function getVideoEmbedUrl(url: string): string {
  const trimmed = url.trim();

  // YouTube (watch / shorts / youtu.be / уже embed)
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([\w-]{6,})/
  );
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}`;
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  // RuTube
  const rutubeMatch = trimmed.match(/rutube\.ru\/(?:video|play\/embed)\/([\w-]+)/);
  if (rutubeMatch) {
    return `https://rutube.ru/play/embed/${rutubeMatch[1]}`;
  }

  // VK Video — поддерживаем vk.com, vkvideo.ru, video_ext.php, clip<oid>_<id>
  const vkEmbed = buildVkVideoEmbed(trimmed);
  if (vkEmbed) return vkEmbed;

  return trimmed;
}

/**
 * Собирает embed-URL для VK Video. Принимает любые форматы:
 *   https://vk.com/video-1_2
 *   https://vkvideo.ru/video-1_2
 *   https://vk.com/clip-1_2
 *   https://vk.com/video_ext.php?oid=-1&id=2&hash=abc
 *   https://vkvideo.ru/video_ext.php?oid=-1&id=2
 *   https://vk.com/video?z=video-1_2%2F...
 * Возвращает null, если ничего не распознано.
 *
 * Хост принудительно меняется на vk.com — vkvideo.ru запрещает встраивание
 * фреймом (X-Frame-Options), а vk.com/video_ext.php — официальный embed.
 */
function buildVkVideoEmbed(url: string): string | null {
  // 1) Прямой embed: video_ext.php — забираем oid, id и опционально hash
  const extMatch = url.match(/video_ext\.php\?([^#\s]+)/i);
  if (extMatch) {
    const params = new URLSearchParams(extMatch[1]);
    const oid = params.get("oid");
    const id = params.get("id");
    if (oid && id) {
      const hash = params.get("hash");
      const out = new URLSearchParams({ oid, id, hd: "2" });
      if (hash) out.set("hash", hash);
      return `https://vk.com/video_ext.php?${out.toString()}`;
    }
  }

  // 2) Шаблоны video<oid>_<id> / clip<oid>_<id> (oid у сообществ отрицательный)
  const slugMatch = url.match(/(?:video|clip)(-?\d+)_(\d+)/i);
  if (slugMatch) {
    return `https://vk.com/video_ext.php?oid=${slugMatch[1]}&id=${slugMatch[2]}&hd=2`;
  }

  return null;
}

/**
 * Тип платформы подкаста для адаптации UI/вёрстки эмбеда.
 */
export type PodcastPlatform =
  | "soundcloud"
  | "spotify"
  | "yandex"
  | "mave"
  | "apple"
  | "vk"
  | "audio"
  | "link";

export interface PodcastEmbed {
  platform: PodcastPlatform;
  src: string;
  height: number;
}

/**
 * Возвращает данные для эмбеда подкаста по URL.
 * Для неизвестных платформ возвращает audio-плеер или ссылку.
 */
export function getPodcastEmbed(url: string): PodcastEmbed {
  const trimmed = url.trim();

  // SoundCloud
  if (/soundcloud\.com/i.test(trimmed)) {
    return {
      platform: "soundcloud",
      src: `https://w.soundcloud.com/player/?url=${encodeURIComponent(trimmed)}&color=%23e92d0a&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`,
      height: 166,
    };
  }

  // Spotify (episode / show)
  const spotifyMatch = trimmed.match(/open\.spotify\.com\/(episode|show)\/([\w]+)/i);
  if (spotifyMatch) {
    return {
      platform: "spotify",
      src: `https://open.spotify.com/embed/${spotifyMatch[1]}/${spotifyMatch[2]}`,
      height: 232,
    };
  }

  // Mave.digital (российская платформа подкастов)
  if (/mave\.digital/i.test(trimmed)) {
    const cleaned = trimmed.replace(/\/$/, "");
    const src = cleaned.endsWith("/embed") ? cleaned : `${cleaned}/embed`;
    return { platform: "mave", src, height: 220 };
  }

  // Apple Podcasts
  if (/podcasts\.apple\.com/i.test(trimmed)) {
    const embedSrc = trimmed.replace("podcasts.apple.com", "embed.podcasts.apple.com");
    return { platform: "apple", src: embedSrc, height: 175 };
  }

  // VK Подкасты — официальный embed:
  //   https://vk.com/podcast<owner>_<id>
  //   https://vkvideo.ru/podcast<owner>_<id>
  //   https://vk.com/podcasts?...&episode=<owner>_<id>
  const vkPodcastMatch =
    trimmed.match(/podcast(-?\d+)_(\d+)/i) ||
    trimmed.match(/[?&]episode=(-?\d+)_(\d+)/i);
  if (vkPodcastMatch && /vk\.com|vkvideo\.ru/i.test(trimmed)) {
    return {
      platform: "vk",
      src: `https://vk.com/podcast_embed.php?audio_owner_id=${vkPodcastMatch[1]}&audio_id=${vkPodcastMatch[2]}`,
      height: 200,
    };
  }

  // Yandex Music podcasts
  const yaMatch = trimmed.match(/music\.yandex\.[a-z]+\/album\/(\d+)(?:\/track\/(\d+))?/i);
  if (yaMatch) {
    const album = yaMatch[1];
    const track = yaMatch[2];
    const src = track
      ? `https://music.yandex.ru/iframe/#track/${track}/${album}`
      : `https://music.yandex.ru/iframe/#album/${album}`;
    return { platform: "yandex", src, height: track ? 100 : 450 };
  }

  // Прямой аудиофайл (mp3, m4a, ogg, wav)
  if (/\.(mp3|m4a|ogg|wav|aac)(\?.*)?$/i.test(trimmed)) {
    return { platform: "audio", src: trimmed, height: 0 };
  }

  // Неизвестная платформа — внешняя ссылка
  return { platform: "link", src: trimmed, height: 0 };
}

/**
 * Проверяет, является ли строка непустой ссылкой.
 */
export function hasMediaLink(url: string | null | undefined): boolean {
  return Boolean(url && url.trim().length > 0);
}

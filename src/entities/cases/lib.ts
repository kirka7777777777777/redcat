import whiteIcon from "@/shared/assets/images/white-icon.svg?url";
import redIcon2 from "@/shared/assets/images/red-icon-2.svg?url";
import pattern1 from "@/shared/assets/images/pattern-1.svg?url";

export const BUSINESS_STATUS_ICONS: Record<number, string> = {
  5: redIcon2,
  6: pattern1,
  7: whiteIcon,
};

export function getBusinessStatusIcon(statusId: number | undefined): string | null {
  if (statusId === undefined) return null;
  return BUSINESS_STATUS_ICONS[statusId] || null;
}

export function getVideoEmbedUrl(url: string): string {
  const trimmed = url.trim();

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([\w-]{6,})/
  );
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}`;
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  const rutubeMatch = trimmed.match(/rutube\.ru\/(?:video|play\/embed)\/([\w-]+)/);
  if (rutubeMatch) {
    return `https://rutube.ru/play/embed/${rutubeMatch[1]}`;
  }

  const vkEmbed = buildVkVideoEmbed(trimmed);
  if (vkEmbed) return vkEmbed;

  return trimmed;
}

// vkvideo.ru blocks iframe embed (X-Frame-Options); use vk.com/video_ext.php
function buildVkVideoEmbed(url: string): string | null {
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

  const slugMatch = url.match(/(?:video|clip)(-?\d+)_(\d+)/i);
  if (slugMatch) {
    return `https://vk.com/video_ext.php?oid=${slugMatch[1]}&id=${slugMatch[2]}&hd=2`;
  }

  return null;
}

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

export function getPodcastEmbed(url: string): PodcastEmbed {
  const trimmed = url.trim();

  if (/soundcloud\.com/i.test(trimmed)) {
    return {
      platform: "soundcloud",
      src: `https://w.soundcloud.com/player/?url=${encodeURIComponent(trimmed)}&color=%23e92d0a&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`,
      height: 166,
    };
  }

  const spotifyMatch = trimmed.match(/open\.spotify\.com\/(episode|show)\/([\w]+)/i);
  if (spotifyMatch) {
    return {
      platform: "spotify",
      src: `https://open.spotify.com/embed/${spotifyMatch[1]}/${spotifyMatch[2]}`,
      height: 232,
    };
  }

  if (/mave\.digital/i.test(trimmed)) {
    const cleaned = trimmed.replace(/\/$/, "");
    const src = cleaned.endsWith("/embed") ? cleaned : `${cleaned}/embed`;
    return { platform: "mave", src, height: 220 };
  }

  if (/podcasts\.apple\.com/i.test(trimmed)) {
    const embedSrc = trimmed.replace("podcasts.apple.com", "embed.podcasts.apple.com");
    return { platform: "apple", src: embedSrc, height: 175 };
  }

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

  const yaMatch = trimmed.match(/music\.yandex\.[a-z]+\/album\/(\d+)(?:\/track\/(\d+))?/i);
  if (yaMatch) {
    const album = yaMatch[1];
    const track = yaMatch[2];
    const src = track
      ? `https://music.yandex.ru/iframe/#track/${track}/${album}`
      : `https://music.yandex.ru/iframe/#album/${album}`;
    return { platform: "yandex", src, height: track ? 100 : 450 };
  }

  if (/\.(mp3|m4a|ogg|wav|aac)(\?.*)?$/i.test(trimmed)) {
    return { platform: "audio", src: trimmed, height: 0 };
  }

  return { platform: "link", src: trimmed, height: 0 };
}

export function hasMediaLink(url: string | null | undefined): boolean {
  return Boolean(url && url.trim().length > 0);
}

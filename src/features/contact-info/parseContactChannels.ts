function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function parseEmailCard(html: string): { href: string; text: string } {
  const fromAttr = html.match(/mailto:([^"'>\s]+)/i)?.[1]?.trim();
  const stripped = stripTags(html);
  const fromText = stripped.match(/[\w.+-]+@[\w.-]+\.\w+/)?.[0];
  const email = fromAttr || fromText || stripped;
  return { href: `mailto:${email}`, text: email };
}

export function parseTelegramCard(html: string): { href: string; text: string } {
  const hrefMatch = html.match(/https?:\/\/t\.me\/([a-zA-Z0-9_]+)/i);
  if (hrefMatch) {
    const handle = hrefMatch[1];
    return { href: `https://t.me/${handle}`, text: `@${handle}` };
  }
  const stripped = stripTags(html);
  const handle = stripped.replace(/^@/, "").trim();
  return { href: `https://t.me/${handle}`, text: `@${handle}` };
}

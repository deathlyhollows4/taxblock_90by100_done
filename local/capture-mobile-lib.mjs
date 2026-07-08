const htmlEntities = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'"
};

export function decodeHtmlEntities(value) {
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    const normalized = entity.toLowerCase();

    if (normalized[0] === "#") {
      const isHex = normalized[1] === "x";
      const codePoint = Number.parseInt(normalized.slice(isHex ? 2 : 1), isHex ? 16 : 10);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : match;
    }

    return htmlEntities[normalized] ?? match;
  });
}

export function normalizeUrl(raw, base) {
  try {
    const decodedRaw = decodeHtmlEntities(raw);
    const url = new URL(decodedRaw, base);
    const normalizedOrigin = new URL(base).origin;
    if (url.origin !== normalizedOrigin) return null;
    if (url.pathname.startsWith("/_next/") || url.pathname.match(/\.(png|jpg|jpeg|webp|svg|ico|css|js|map)$/i)) {
      return null;
    }
    url.hash = "";
    if (url.search && !url.pathname.startsWith("/contact")) url.search = "";
    return url.href;
  } catch {
    return null;
  }
}

export function extractLinks(html, baseUrl) {
  const links = new Set();
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const normalized = normalizeUrl(match[1], baseUrl);
    if (normalized) links.add(normalized);
  }
  return links;
}

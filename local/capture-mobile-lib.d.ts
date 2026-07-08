export function decodeHtmlEntities(value: string): string;
export function normalizeUrl(raw: string, base: string): string | null;
export function extractLinks(html: string, baseUrl: string): Set<string>;

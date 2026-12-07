export function buildCdnUrl(path?: string | null): string {
  const trimmed = path?.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const base = (
    process.env.NEXT_PUBLIC_IMG ||
    "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com/"
  ).replace(/\/+$/, "");
  return `${base}/${trimmed.replace(/^\/+/, "")}`;
}

export function stripHtml(html?: string | null): string {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&rsquo;/gi, "'")
    .replace(/&lsquo;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function formatBlogDate(dateStr?: string | null): string {
  if (!dateStr) return "";
  const num = Number(dateStr);
  const date = Number.isFinite(num) && dateStr.trim() !== ""
    ? new Date(num)
    : new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function estimateReadTime(htmlOrText?: string | null): string {
  const text = stripHtml(htmlOrText);
  if (!text) return "3 min read";
  const words = text.split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}


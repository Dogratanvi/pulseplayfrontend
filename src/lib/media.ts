export function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  return match ? match[1] : null;
}

export function isPlayableVideoUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (extractYouTubeId(trimmed)) return true;
  if (!/^https?:\/\//i.test(trimmed)) return true;
  return /\.(mp4|webm|mov|m4v|ogg)(\?|#|$)/i.test(trimmed);
}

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

const SKIPPED_FALLBACK_KEYS = new Set([
  "alignment",
  "align",
  "style",
  "service",
  "type",
  "id",
  "url",
  "source",
  "embed",
  "extension",
  "mime",
]);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function decodeAndStripTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&rsquo;/gi, "'")
    .replace(/&lsquo;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function extractFallbackStrings(value: unknown): string[] {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed ? [trimmed] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => extractFallbackStrings(item));
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    const results: string[] = [];
    for (const [key, val] of entries) {
      if (SKIPPED_FALLBACK_KEYS.has(key)) continue;
      results.push(...extractFallbackStrings(val));
    }
    return results;
  }
  return [];
}

function renderListItems(items: unknown[], tag: "ul" | "ol"): string {
  return items
    .map((item) => {
      if (typeof item === "string") {
        const text = item.trim();
        return text ? `<li>${text}</li>` : "";
      }
      if (item && typeof item === "object") {
        const obj = item as Record<string, unknown>;
        const rawContent =
          typeof obj.content === "string"
            ? obj.content
            : typeof obj.text === "string"
              ? obj.text
              : "";
        const content = rawContent.trim();
        const nestedItems = Array.isArray(obj.items)
          ? renderListItems(obj.items, tag)
          : "";
        const nestedHtml = nestedItems
          ? `<${tag}>${nestedItems}</${tag}>`
          : "";
        if (!content && !nestedHtml) return "";
        return `<li>${content}${nestedHtml}</li>`;
      }
      return "";
    })
    .filter(Boolean)
    .join("");
}

function renderEditorJsBlock(block: unknown): string {
  if (!block || typeof block !== "object") return "";
  const record = block as Record<string, unknown>;
  const type = typeof record.type === "string" ? record.type.toLowerCase() : "";
  const data =
    record.data && typeof record.data === "object"
      ? (record.data as Record<string, unknown>)
      : {};

  switch (type) {
    case "paragraph": {
      const text = typeof data.text === "string" ? data.text.trim() : "";
      return text ? `<p>${text}</p>` : "";
    }
    case "header": {
      const text = typeof data.text === "string" ? data.text.trim() : "";
      if (!text) return "";
      const rawLevel = Number(data.level);
      const level =
        Number.isInteger(rawLevel) && rawLevel >= 1 && rawLevel <= 6
          ? rawLevel
          : 2;
      return `<h${level}>${text}</h${level}>`;
    }
    case "list":
    case "checklist": {
      const tag = data.style === "ordered" ? "ol" : "ul";
      const items = Array.isArray(data.items) ? data.items : [];
      const inner = renderListItems(items, tag);
      return inner ? `<${tag}>${inner}</${tag}>` : "";
    }
    case "quote": {
      const text = typeof data.text === "string" ? data.text.trim() : "";
      if (!text) return "";
      const caption =
        typeof data.caption === "string" ? data.caption.trim() : "";
      return caption
        ? `<blockquote>${text}<cite class="mt-2 block text-sm not-italic text-[#626366]">${caption}</cite></blockquote>`
        : `<blockquote>${text}</blockquote>`;
    }
    case "code": {
      const code = typeof data.code === "string" ? data.code : "";
      if (!code.trim()) return "";
      return `<pre><code>${escapeHtml(code)}</code></pre>`;
    }
    case "image": {
      const fileObj =
        data.file && typeof data.file === "object"
          ? (data.file as Record<string, unknown>)
          : null;
      const rawUrl =
        (typeof fileObj?.url === "string" ? fileObj.url : "") ||
        (typeof data.url === "string" ? data.url : "");
      const src = buildCdnUrl(rawUrl);
      if (!src) return "";
      const caption =
        typeof data.caption === "string" ? data.caption.trim() : "";
      const alt = caption
        ? decodeAndStripTags(caption) || "Article image"
        : "Article image";
      return caption
        ? `<figure><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" /><figcaption>${caption}</figcaption></figure>`
        : `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" />`;
    }
    case "delimiter":
      return "<hr />";
    case "table": {
      const rows = Array.isArray(data.content) ? data.content : [];
      const validRows = rows.filter((row): row is unknown[] =>
        Array.isArray(row)
      );
      if (validRows.length === 0) return "";
      const withHeadings = Boolean(data.withHeadings);
      const formatCell = (cell: unknown): string => {
        if (typeof cell === "string") return cell;
        if (typeof cell === "number" || typeof cell === "boolean") {
          return String(cell);
        }
        return extractFallbackStrings(cell).join(" ");
      };
      const renderRow = (row: unknown[], cellTag: "th" | "td"): string =>
        `<tr>${row.map((cell) => `<${cellTag}>${formatCell(cell)}</${cellTag}>`).join("")}</tr>`;

      if (withHeadings) {
        const headHtml = `<thead>${renderRow(validRows[0], "th")}</thead>`;
        const bodyRows = validRows.slice(1);
        const bodyHtml =
          bodyRows.length > 0
            ? `<tbody>${bodyRows.map((r) => renderRow(r, "td")).join("")}</tbody>`
            : "";
        return `<table>${headHtml}${bodyHtml}</table>`;
      }
      return `<table><tbody>${validRows.map((r) => renderRow(r, "td")).join("")}</tbody></table>`;
    }
    case "raw": {
      const html = typeof data.html === "string" ? data.html.trim() : "";
      if (html) return html;
      const text = extractFallbackStrings(data).join(" ").trim();
      return text ? `<p>${text}</p>` : "";
    }
    default: {
      const text = extractFallbackStrings(data).join(" ").trim();
      return text ? `<p>${text}</p>` : "";
    }
  }
}

function parseEditorJsPayload(
  raw?: string | null
): { blocks: unknown[] } | null {
  if (!raw) return null;
  let current: unknown = raw.trim();
  if (!current || typeof current !== "string") return null;

  for (let i = 0; i < 2 && typeof current === "string"; i += 1) {
    const trimmed = current.trim();
    if (trimmed.startsWith("{")) {
      try {
        const parsed: unknown = JSON.parse(trimmed);
        if (
          parsed &&
          typeof parsed === "object" &&
          !Array.isArray(parsed) &&
          Array.isArray((parsed as { blocks?: unknown }).blocks)
        ) {
          return parsed as { blocks: unknown[] };
        }
        return null;
      } catch {
        return null;
      }
    }
    if (trimmed.startsWith('"')) {
      try {
        current = JSON.parse(trimmed);
      } catch {
        return null;
      }
    } else {
      return null;
    }
  }
  return null;
}

export function editorJsToHtml(raw?: string | null): string {
  const payload = parseEditorJsPayload(raw);
  if (!payload) return "";
  return payload.blocks.map(renderEditorJsBlock).filter(Boolean).join("\n");
}

function stripHtmlInternal(html?: string | null, depth = 0): string {
  if (!html) return "";
  const trimmed = html.trim();
  if (!trimmed) return "";

  if (depth < 3 && trimmed.startsWith("{")) {
    const htmlFromEditorJs = editorJsToHtml(trimmed);
    if (htmlFromEditorJs) {
      return decodeAndStripTags(htmlFromEditorJs);
    }
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (parsed && typeof parsed === "object") {
        if (Array.isArray((parsed as { blocks?: unknown }).blocks)) {
          return "";
        }
        return decodeAndStripTags(extractFallbackStrings(parsed).join(" "));
      }
    } catch {
      // Fall through to plain HTML stripping
    }
  }

  if (depth < 3 && (trimmed.startsWith("[") || trimmed.startsWith('"'))) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (typeof parsed === "string") {
        return stripHtmlInternal(parsed, depth + 1);
      }
      if (Array.isArray(parsed)) {
        const parts = parsed
          .map((item) => {
            if (typeof item === "string") {
              return stripHtmlInternal(item, depth + 1);
            }
            if (
              item &&
              typeof item === "object" &&
              typeof (item as { type?: unknown }).type === "string"
            ) {
              return decodeAndStripTags(renderEditorJsBlock(item));
            }
            return decodeAndStripTags(extractFallbackStrings(item).join(" "));
          })
          .filter(Boolean);
        return parts.join(" ").replace(/\s+/g, " ").trim();
      }
    } catch {
      // Fall through to plain HTML stripping
    }
  }

  return decodeAndStripTags(trimmed);
}

export function stripHtml(html?: string | null): string {
  return stripHtmlInternal(html, 0);
}

export function parseDateTimestamp(
  dateStr?: string | null,
  objectIdFallback?: string | null
): number {
  if (dateStr && dateStr.trim() !== "") {
    const trimmed = dateStr.trim();
    if (/^\d+$/.test(trimmed)) {
      const num = Number(trimmed);
      if (Number.isFinite(num)) {
        return trimmed.length <= 10 ? num * 1000 : num;
      }
    }
    const parsed = Date.parse(trimmed);
    if (Number.isFinite(parsed)) return parsed;
  }

  // Fallback to MongoDB ObjectId embedded creation timestamp
  const idTrimmed = objectIdFallback?.trim();
  if (idTrimmed && /^[0-9a-fA-F]{24}$/.test(idTrimmed)) {
    return parseInt(idTrimmed.slice(0, 8), 16) * 1000;
  }

  return 0;
}

export function formatBlogDate(
  dateStr?: string | null,
  objectIdFallback?: string | null
): string {
  const ts = parseDateTimestamp(dateStr, objectIdFallback);
  if (!ts) return dateStr?.trim() || "";
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return dateStr || "";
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


export const COOKIE_CONSENT_NAME = "ppd_cookie_consent";
export const COOKIE_CONSENT_VERSION = 1;
export const COOKIE_CONSENT_MAX_AGE = 60 * 60 * 24 * 180; // 180 days
export const OPEN_COOKIE_SETTINGS_EVENT = "ppd:open-cookie-settings";

export interface CookieConsentPreferences {
  version: number;
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

export function writeCookie(
  name: string,
  value: string,
  maxAgeSeconds = COOKIE_CONSENT_MAX_AGE
): void {
  if (typeof document === "undefined") return;
  const isSecure =
    typeof window !== "undefined" && window.location.protocol === "https:";
  const secureFlag = isSecure ? "; Secure" : "";
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(
    value
  )}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax${secureFlag}`;
}

export function getCookieConsent(): CookieConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      readCookie(COOKIE_CONSENT_NAME) ||
      window.localStorage.getItem(COOKIE_CONSENT_NAME);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      parsed.version !== COOKIE_CONSENT_VERSION
    ) {
      return null;
    }
    return {
      version: COOKIE_CONSENT_VERSION,
      essential: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function applyConsentToThirdParties(
  prefs: CookieConsentPreferences
): void {
  if (typeof window === "undefined") return;

  // Google Consent Mode v2 update
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: prefs.analytics ? "granted" : "denied",
      ad_storage: prefs.marketing ? "granted" : "denied",
      ad_user_data: prefs.marketing ? "granted" : "denied",
      ad_personalization: prefs.marketing ? "granted" : "denied",
      functionality_storage: "granted",
      security_storage: "granted",
    });
  }

  // Microsoft Clarity consent signal
  if (typeof window.clarity === "function") {
    try {
      window.clarity("consent", prefs.analytics);
    } catch {
      // ignore if clarity is not yet ready
    }
  }
}

export function saveCookieConsent(
  preferences: Pick<CookieConsentPreferences, "analytics" | "marketing">
): CookieConsentPreferences {
  const payload: CookieConsentPreferences = {
    version: COOKIE_CONSENT_VERSION,
    essential: true,
    analytics: Boolean(preferences.analytics),
    marketing: Boolean(preferences.marketing),
    updatedAt: new Date().toISOString(),
  };

  const serialized = JSON.stringify(payload);
  writeCookie(COOKIE_CONSENT_NAME, serialized, COOKIE_CONSENT_MAX_AGE);

  try {
    window.localStorage.setItem(COOKIE_CONSENT_NAME, serialized);
  } catch {
    // ignore storage quota / privacy mode errors
  }

  applyConsentToThirdParties(payload);
  return payload;
}

export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}


import type { ReactNode } from "react";

export interface SocialLink {
  name: string;
  href: string;
  icon: ReactNode;
}

const ICON_CLASS =
  "size-[18px] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/pulseplaydigital/",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <defs>
          <radialGradient id="ig-brand-grad" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="5%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-brand-grad)" />
        <rect
          x="6.2"
          y="6.2"
          width="11.6"
          height="11.6"
          rx="3.3"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.7"
        />
        <circle
          cx="12"
          cy="12"
          r="2.8"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.7"
        />
        <circle cx="15.4" cy="8.6" r="0.85" fill="#ffffff" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/pulseplaydigital",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
        <path
          d="M15.4 12.8l.45-2.9h-2.8V8c0-.8.39-1.57 1.64-1.57h1.27V3.96s-1.15-.2-2.25-.2c-2.3 0-3.8 1.39-3.8 3.91V9.9H7.35v2.9h2.56v7.01a10.2 10.2 0 0 0 3.14 0V12.8h2.35z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/pulseplaydigital/",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#0A66C2" />
        <path
          d="M7.5 17.8H5.1V10h2.4v7.8zM6.3 8.95a1.38 1.38 0 1 1 0-2.76 1.38 1.38 0 0 1 0 2.76zM18.9 17.8h-2.4v-3.8c0-.9-.02-2.06-1.26-2.06-1.26 0-1.45.98-1.45 2v3.86h-2.4V10h2.3v1.07h.03c.32-.6 1.1-1.24 2.27-1.24 2.43 0 2.91 1.6 2.91 3.68v4.29z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UC-Zqx8qL5Er9GMXWj0KXKqA",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <path
          d="M22.2 7.2a2.75 2.75 0 0 0-1.94-1.95C18.55 4.8 12 4.8 12 4.8s-6.55 0-8.26.45A2.75 2.75 0 0 0 1.8 7.2 28.9 28.9 0 0 0 1.35 12c0 1.63.16 3.24.45 4.8a2.75 2.75 0 0 0 1.94 1.95c1.71.45 8.26.45 8.26.45s6.55 0 8.26-.45a2.75 2.75 0 0 0 1.94-1.95c.29-1.56.45-3.17.45-4.8 0-1.63-.16-3.24-.45-4.8z"
          fill="#FF0000"
        />
        <polygon points="9.9,15.1 15.5,12 9.9,8.9" fill="#ffffff" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://twitter.com/PulsePlayD",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <path
          d="M17.9 3.5h2.9l-6.34 7.25L21.9 20.5h-5.84l-4.57-5.98-5.23 5.98H3.35l6.78-7.75L2.9 3.5h5.98l4.13 5.46L17.9 3.5zm-1.02 15.27h1.61L7.08 5.14H5.35l11.53 13.63z"
          fill="#000000"
        />
      </svg>
    ),
  },
  {
    name: "Google",
    href: "https://www.google.com/maps/place//data=!4m3!3m2!1s0x391b511868385d05:0x1137ef5b9dec748!12e1?source=g.page.m.ia._&laa=nmx-review-solicitation-ia2",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <path
          d="M21.8 12.23c0-.72-.06-1.42-.18-2.09H12v3.96h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.52z"
          fill="#4285F4"
        />
        <path
          d="M12 22.2c2.75 0 5.06-.91 6.75-2.46l-3.3-2.56c-.91.61-2.08.98-3.45.98-2.66 0-4.91-1.8-5.71-4.21H2.88v2.64A10.2 10.2 0 0 0 12 22.2z"
          fill="#34A853"
        />
        <path
          d="M6.29 13.95a6.12 6.12 0 0 1 0-3.9V7.41H2.88a10.2 10.2 0 0 0 0 9.18l3.41-2.64z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.84c1.5 0 2.84.51 3.9 1.53l2.92-2.92C17.05 2.8 14.75 1.8 12 1.8A10.2 10.2 0 0 0 2.88 7.41l3.41 2.64c.8-2.41 3.05-4.21 5.71-4.21z"
          fill="#EA4335"
        />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/pulseplaydigital/",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#E60023" />
        <path
          d="M12.22 6.2c-3.34 0-5.12 2.25-5.12 4.71 0 1.14.6 2.57 1.56 3.02.15.07.23.04.27-.11l.24-.98c.02-.09.01-.17-.05-.25-.32-.39-.58-1.1-.58-1.76 0-1.7 1.3-3.35 3.5-3.35 1.9 0 3.23 1.29 3.23 3.13 0 2.09-1.05 3.54-2.42 3.54-.76 0-1.33-.63-1.15-1.4.22-.92.64-1.91.64-2.57 0-.59-.32-1.09-.98-1.09-.78 0-1.4.8-1.4 1.88 0 .68.23 1.15.23 1.15l-.94 3.97c-.25 1.04-.09 2.34-.03 2.48.03.07.11.09.16.03.08-.1 1.02-1.26 1.33-2.37l.51-1.95c.27.51 1.05.94 1.88.94 2.47 0 4.25-2.25 4.25-5.05 0-2.68-2.2-4.69-5.03-4.69z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    name: "Snapchat",
    href: "https://www.snapchat.com/add/pulseplayd",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <path
          d="M12.05 3.2c-2.78 0-4.95 1.95-5.04 4.88-.02.82.08 1.65.17 2.15-.33.17-.77.08-1.07-.03-.42-.14-.82.08-.92.42-.12.39.2.8.8 1.03.7.26 1.08.48 1.18.78.11.33-.31 1.15-1.21 2.02-.81.79-1.71 1.22-2.21 1.41-.32.12-.5.42-.42.73.11.42.71.71 1.82.91.2.04.31.22.39.51.11.35.22.63.62.63.39 0 .92-.19 1.72-.19.72 0 1.32.22 2.01.64.63.39 1.31.79 2.16.79s1.53-.4 2.16-.79c.69-.42 1.29-.64 2.01-.64.8 0 1.33.19 1.72.19.4 0 .51-.28.62-.63.08-.29.19-.47.39-.51 1.11-.2 1.71-.49 1.82-.91.08-.31-.1-.61-.42-.73-.5-.19-1.4-.62-2.21-1.41-.9-.87-1.32-1.69-1.21-2.02.1-.3.48-.52 1.18-.78.6-.23.92-.64.8-1.03-.1-.34-.5-.56-.92-.42-.3.11-.74.2-1.07.03.09-.5.19-1.33.17-2.15-.09-2.93-2.26-4.88-5.04-4.88z"
          fill="#FFFC00"
          stroke="#111111"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Clubhouse",
    href: "https://www.clubhouse.com/club/pulseplay-digital",
    icon: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
        <path
          d="M17.4 10.6V6.2a1.3 1.3 0 0 0-2.6 0v3.2V4.8a1.3 1.3 0 0 0-2.6 0v4.8V5.5a1.3 1.3 0 0 0-2.6 0v6.3l-1.5-1.5a1.35 1.35 0 0 0-1.9 1.9l3.7 4.2c1.2 1.4 2.8 2.2 4.7 2.2 3.4 0 5.9-2.6 5.9-6V8.6a1.3 1.3 0 0 0-2.6 0v2h-.5z"
          fill="#FFDF59"
          stroke="#E5B82A"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.2 6.8l1.6 1.1M4.2 9.9l1.9.3M4.8 13l1.7-.7"
          stroke="#F5B82E"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Threads",
    href: "https://www.threads.net/@pulseplaydigital",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={ICON_CLASS} aria-hidden="true">
        <path d="M18.6 11.4c-.3-4.3-3-6.9-6.9-6.9-4.2 0-7.2 3.1-7.2 7.5s3 7.5 7.3 7.5c2.6 0 4.8-1 6.1-2.8" />
        <path d="M15.6 11.8c0-2.2-1.5-3.7-3.7-3.7-2.1 0-3.6 1.4-3.6 3.5 0 2.1 1.6 3.5 3.7 3.5 2.1 0 3.6-1.2 3.6-3.3 0-1.1-.1-2.3-.5-3.2" />
        <path d="M15.5 11.7c2 .7 3.3 2 3.3 3.8 0 2.2-2.1 4-5.5 4" />
      </svg>
    ),
  },
];

export const BRAND_SOCIAL_ICONS: Record<string, ReactNode> = {
  instagram: SOCIAL_LINKS[0].icon,
  facebook: SOCIAL_LINKS[1].icon,
  linkedin: SOCIAL_LINKS[2].icon,
  youtube: SOCIAL_LINKS[3].icon,
  twitter: SOCIAL_LINKS[4].icon,
  medium: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#111111" />
      <circle cx="8.2" cy="12" r="3.1" fill="#ffffff" />
      <ellipse cx="13.8" cy="12" rx="1.6" ry="2.9" fill="#ffffff" />
      <ellipse cx="16.9" cy="12" rx="0.7" ry="2.6" fill="#ffffff" />
    </svg>
  ),
  dribble: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#EA4C89" />
      <path
        d="M8.56 3.75c2.8 3.6 4.7 7.8 5.64 12.6M4.2 10.6c4.2 0 8.5-.9 12.1-3.4M6.3 18.6c2.6-3.4 6.2-5.3 10.7-5.3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  portfolio: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#00A2CE" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" fill="none" stroke="#ffffff" strokeWidth="1.5" />
      <path d="M2.8 12h18.4" stroke="#ffffff" strokeWidth="1.5" />
    </svg>
  ),
};

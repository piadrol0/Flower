import type { ReactNode } from "react";

/* One set of line icons, drawn on the same grid with the same pen. */

const ICONS = {
  bag: (
    <>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" />
    </>
  ),
  box: <path d="M4.5 8 12 4l7.5 4v8L12 20l-7.5-4V8Zm0 0L12 12l7.5-4M12 12v8" />,
  calendar: <path d="M5 7h14v12H5zM5 11h14M9 4.5V8m6-3.5V8" />,
  card: (
    <>
      <path d="M4 6.5h16v11H4z" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  check: <path d="m6 12.5 4 4 8-9" />,
  close: <path d="m7 7 10 10M17 7 7 17" />,
  down: <path d="m7 10 5 5 5-5" />,
  filter: (
    <>
      <path d="M4 7h10m4 0h2M4 16h3m4 0h9" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="9" cy="16" r="2" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="8.5" r="2" />
      <path d="M12 6.5c0-4 5-3 3.5.5 3.8-.9 3.8 4.2 0 3.5C17 14 12 14.5 12 10.5c0 4-5 3.5-3.5 0-3.8.7-3.8-4.4 0-3.5C7 3.5 12 2.5 12 6.5ZM12 13v8m0-3c2-2.5 4-2.5 5-2.5" />
    </>
  ),
  /** Ahead, the way Persian is read. */
  forward: <path d="M19 12H5m6-6-6 6 6 6" />,
  heart: <path d="M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20Z" />,
  home: <path d="M4 11.5 12 5l8 6.5V19h-5v-5H9v5H4v-7.5Z" />,
  instagram: (
    <>
      <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M16.3 7.7h.01" />
    </>
  ),
  menu: <path d="M4 8h16M8 15h12" />,
  minus: <path d="M6 12h12" />,
  next: <path d="m14 7-5 5 5 5" />,
  out: <path d="M14 5H6v14h8M19 12H10m6-3.5 3.5 3.5-3.5 3.5" />,
  paper: <path d="m6 4 6 16L18 4M6 4l6 4 6-4M9.5 13.5h5" />,
  pin: (
    <>
      <path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  play: <path d="M9 7v10l8-5-8-5Z" />,
  plus: <path d="M12 6v12M6 12h12" />,
  previous: <path d="m10 7 5 5-5 5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  shop: (
    <>
      <rect x="4.5" y="4.5" width="6" height="6" rx="1" />
      <rect x="13.5" y="4.5" width="6" height="6" rx="1" />
      <rect x="4.5" y="13.5" width="6" height="6" rx="1" />
      <rect x="13.5" y="13.5" width="6" height="6" rx="1" />
    </>
  ),
  sort: <path d="M8 5v14m-3-3 3 3 3-3M16 19V5m-3 3 3-3 3 3" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.5-4 3.3-6 7-6s6.5 2 7 6" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`icon ${className}`}>
      {ICONS[name]}
    </svg>
  );
}

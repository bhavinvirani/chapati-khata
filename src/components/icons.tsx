import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const Base = (props: P) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.9}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  />
);

export const IcRefresh = (p: P) => (
  <Base {...p}>
    <path d="M21 12a9 9 0 1 1-2.6-6.36M21 4v5h-5" />
  </Base>
);
export const IcCheck = (p: P) => (
  <Base {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Base>
);
export const IcLock = (p: P) => (
  <Base {...p}>
    <rect x="4.5" y="11" width="15" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Base>
);
export const IcPlus = (p: P) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);
export const IcX = (p: P) => (
  <Base {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Base>
);
export const IcPencil = (p: P) => (
  <Base {...p}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </Base>
);
export const IcTrash = (p: P) => (
  <Base {...p}>
    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
  </Base>
);
export const IcDownload = (p: P) => (
  <Base {...p}>
    <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
  </Base>
);
export const IcShare = (p: P) => (
  <Base {...p}>
    <path d="M12 15V3m0 0 4 4m-4-4L8 7" />
    <path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" />
  </Base>
);
export const IcBell = (p: P) => (
  <Base {...p}>
    <path d="M18 9a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16S18 14 18 9" />
    <path d="M13.7 20a2 2 0 0 1-3.4 0" />
  </Base>
);
export const IcBellOff = (p: P) => (
  <Base {...p}>
    <path d="M9.4 3.6A6 6 0 0 1 18 9c0 1.9.3 3.3.7 4.3M6.3 6.3A6 6 0 0 0 6 9c0 5-2 6.5-2 6.5h12.5" />
    <path d="M13.7 20a2 2 0 0 1-3.4 0" />
    <path d="M3 3l18 18" />
  </Base>
);
export const IcGear = (p: P) => (
  <Base {...p}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </Base>
);

/** Roti disc — the signature mark. */
export function Roti({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="var(--marigold-tint)"
        stroke="var(--marigold-deep)"
        strokeWidth="1.4"
      />
      <circle cx="9" cy="10" r="1.15" fill="var(--marigold-deep)" />
      <circle cx="14.5" cy="9.5" r="0.8" fill="var(--marigold-deep)" />
      <circle cx="13" cy="14.5" r="1.05" fill="var(--marigold-deep)" />
      <circle cx="8.5" cy="14" r="0.7" fill="var(--marigold-deep)" />
    </svg>
  );
}

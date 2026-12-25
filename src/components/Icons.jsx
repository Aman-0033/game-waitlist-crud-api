function IconBase({ children, size = 16, strokeWidth = 1.65 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/**
 * Custom faceted gaming prism command mark (monochromatic geometric emblem).
 */
export function BrandMarkIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <polygon points="12 2.5 20.5 7.4 20.5 16.6 12 21.5 3.5 16.6 3.5 7.4" />
      <path d="M7.8 9.2L12 16.8l4.2-7.6" />
      <path d="M12 2.5v5.2" />
      <circle cx="12" cy="11.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LayoutGridIcon() {
  return (
    <IconBase>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </IconBase>
  );
}

export function UsersIcon() {
  return (
    <IconBase>
      <circle cx="9.5" cy="8.5" r="3.2" />
      <path d="M3.5 19.2c0-3 2.7-5.2 6-5.2s6 2.2 6 5.2" />
      <path d="M16.5 6.2a2.8 2.8 0 0 1 0 5.4" />
      <path d="M18.2 14.3c1.6.7 2.8 2.2 2.8 4.2" />
    </IconBase>
  );
}

export function GamepadIcon() {
  return (
    <IconBase>
      <rect x="2.5" y="7" width="19" height="10.5" rx="4.2" />
      <path d="M7.5 10.5v3.5" />
      <path d="M5.75 12.25h3.5" />
      <circle cx="15.5" cy="11" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="17.8" cy="13.2" r="0.9" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function LayersIcon() {
  return (
    <IconBase>
      <polygon points="12 3.5 21 8.2 12 12.9 3 8.2" />
      <path d="M3 12.3l9 4.7 9-4.7" />
      <path d="M3 16.2l9 4.7 9-4.7" />
    </IconBase>
  );
}

export function ClockIcon() {
  return (
    <IconBase>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </IconBase>
  );
}

export function MenuIcon() {
  return (
    <IconBase>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h12" />
    </IconBase>
  );
}

export function ChevronRightIcon() {
  return (
    <IconBase size={14}>
      <path d="M9 6l6 6-6 6" />
    </IconBase>
  );
}

export function TerminalIcon() {
  return (
    <IconBase size={14}>
      <path d="M5 8l4 4-4 4" />
      <path d="M12 16h7" />
    </IconBase>
  );
}

export function PlusIcon() {
  return (
    <IconBase>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </IconBase>
  );
}

export function SearchIcon() {
  return (
    <IconBase>
      <circle cx="11" cy="11" r="6.8" />
      <path d="M20 20l-3.6-3.6" />
    </IconBase>
  );
}

export function RefreshIcon() {
  return (
    <IconBase size={15}>
      <path d="M20.5 12a8.5 8.5 0 1 1-2.5-6" />
      <path d="M20.5 3.5V9H15" />
    </IconBase>
  );
}

export function EyeIcon() {
  return (
    <IconBase size={15}>
      <path d="M2.2 12S5.6 5.5 12 5.5 21.8 12 21.8 12 18.4 18.5 12 18.5 2.2 12 2.2 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </IconBase>
  );
}

export function PencilIcon() {
  return (
    <IconBase size={15}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z" />
    </IconBase>
  );
}

export function TrashIcon() {
  return (
    <IconBase size={15}>
      <path d="M3.5 6h17" />
      <path d="M8.5 6V4h7v2" />
      <path d="M18.5 6l-1 14h-11l-1-14" />
      <path d="M10 10.8v5.5" />
      <path d="M14 10.8v5.5" />
    </IconBase>
  );
}

export function CloseIcon() {
  return (
    <IconBase>
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </IconBase>
  );
}

export function AlertIcon() {
  return (
    <IconBase>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 8v4.2" />
      <path d="M12 16h.01" />
    </IconBase>
  );
}

export function InboxIcon() {
  return (
    <IconBase size={24}>
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </IconBase>
  );
}

export function CopyIcon() {
  return (
    <IconBase size={14}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </IconBase>
  );
}

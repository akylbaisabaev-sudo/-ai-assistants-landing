interface IconProps {
  size?: number;
  className?: string;
}

export function TelegramIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M21.5 3.5 2.75 10.9c-1.24.5-1.23 1.2-.22 1.5l4.8 1.5 1.85 5.6c.23.55.4.77.8.77.38 0 .56-.18.78-.4l1.9-1.83 4.86 3.55c.7.42 1.2.2 1.4-.65l3.32-15.5c.3-1.15-.38-1.6-1.7-1.14Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M7.33 13.9 17 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function VkIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="6" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6.7 8.2c.15 3.7 2 6 5.2 6h.3v-2.2c1.2.12 2.1.98 2.5 2.2h1.9c-.45-1.7-1.65-2.6-2.4-3 .75-.45 1.8-1.5 2.05-3H14.5c-.32 1.3-1.28 2.3-2.3 2.4V8.2h-1.9v4c-1 0-2.15-1.35-2.2-4H6.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WhatsAppIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.3A9 9 0 1 0 12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.6 8.3c.2-.5.4-.5.6-.5h.5c.15 0 .35 0 .5.4.2.5.6 1.5.65 1.6.06.1.1.25 0 .4-.08.2-.13.3-.25.45-.13.15-.27.34-.38.45-.13.13-.26.27-.12.5.15.25.66 1.1 1.4 1.8.97.9 1.78 1.16 2.03 1.3.25.13.4.1.55-.06.15-.16.63-.73.8-.98.16-.25.32-.2.53-.12.22.08 1.37.65 1.6.77.24.12.4.18.45.28.06.1.06.6-.14 1.17-.2.58-1.16 1.1-1.6 1.16-.42.07-.95.1-1.53-.1a13 13 0 0 1-1.4-.53 8.3 8.3 0 0 1-3.2-2.6 8.6 8.6 0 0 1-1.6-2.8c-.17-.53-.28-1.1.03-1.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function YoutubeIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" />
    </svg>
  );
}

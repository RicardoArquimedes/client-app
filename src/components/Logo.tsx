type LogoProps = {
  size?: number;
};

/** Isologo de PoliMarket: una etiqueta de precio minimalista (rombo + ojal). */
export function Logo({ size = 28 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pm-logo-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00A9A5" />
          <stop offset="1" stopColor="#0B5351" />
        </linearGradient>
        <mask id="pm-logo-mark">
          <rect width="64" height="64" fill="black" />
          <rect x="19" y="19" width="26" height="26" rx="6" fill="white" transform="rotate(45 32 32)" />
          <circle cx="32" cy="14" r="4" fill="black" />
        </mask>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#pm-logo-grad)" />
      <rect width="64" height="64" rx="16" fill="white" mask="url(#pm-logo-mark)" />
    </svg>
  );
}

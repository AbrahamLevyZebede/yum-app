export function YumLogoIcon({ size = 40 }: { size?: number }) {
  const r = size * 0.22;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="22" fill="#6B7AE8"/>
      <text
        x="50"
        y="64"
        textAnchor="middle"
        fontFamily="'Pacifico', 'Dancing Script', 'Brush Script MT', cursive"
        fontSize="38"
        fontWeight="400"
        fill="white"
      >
        yum
      </text>
    </svg>
  );
}

export function YumLogoFull({ size = 32 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <YumLogoIcon size={size} />
    </div>
  );
}

export function YumLogoBig() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" rx="22" fill="#6B7AE8"/>
        <text
          x="50" y="65"
          textAnchor="middle"
          fontFamily="'Pacifico', 'Dancing Script', cursive"
          fontSize="36"
          fill="white"
        >yum</text>
      </svg>
    </div>
  );
}

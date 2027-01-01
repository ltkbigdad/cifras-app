export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="#f59e0b" strokeWidth="2" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="rgba(245,158,11,.14)" strokeOpacity=".4" />
      <path d="M12.5 21.5V11L22 9v10.5" />
      <circle cx="10" cy="22" r="2.5" />
      <circle cx="19.5" cy="20" r="2.5" />
    </svg>
  );
}

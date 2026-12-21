export default function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg className="brand__mark" width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="0.6" y="0.6" width="30.8" height="30.8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 8v16M24 8v16M8 16h16" stroke="currentColor" strokeWidth="2.6" />
      <rect x="12.6" y="12.6" width="6.8" height="6.8" fill="#ff4a17" />
    </svg>
  );
}

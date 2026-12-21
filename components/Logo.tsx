export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg className="brand__mark" width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="18.4" stroke="currentColor" strokeWidth="1.1" opacity="0.35" />
      <path
        d="M20 4.5c4.4 3.4 6.6 7.2 6.6 11.1 0 4.6-3 7.6-6.6 7.6s-6.6-3-6.6-7.6c0-3.9 2.2-7.7 6.6-11.1Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M20 23.2v12.3M13.2 16.6c-3.6 1.6-5.4 4.4-5.4 7.6 0 3.9 3.1 6.6 7.2 6.6M26.8 16.6c3.6 1.6 5.4 4.4 5.4 7.6 0 3.9-3.1 6.6-7.2 6.6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

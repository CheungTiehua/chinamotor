export function ShieldBadge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Shield outline */}
      <path
        d="M32 4L8 14v22c0 15.5 10.2 22.5 24 28 13.8-5.5 24-12.5 24-28V14L32 4z"
        fill="#0A438A"
        stroke="#0A438A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Mobius/infinity strip */}
      <path
        d="M24 28c0-3 2-5 4-5s3 1 4 3c2 4 0 8-4 10-4 2-8 0-8-4s2-6 6-6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Checkmark */}
      <path
        d="M22 44l6 6 14-14"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

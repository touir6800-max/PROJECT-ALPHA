interface NotaryEmblemProps {
  className?: string;
}

/** Minimal geometric emblem referencing classical legal balance and seal geometry */
export function NotaryEmblem({ className = 'w-8 h-8' }: NotaryEmblemProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="32"
        height="32"
        stroke="currentColor"
        strokeWidth="1.15"
        opacity="0.85"
      />
      <rect
        x="7.5"
        y="7.5"
        width="25"
        height="25"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.45"
      />
      <path
        d="M20 11V28.5M14.5 28.5H25.5M13 15.5H27"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
      <path
        d="M13 15.5L10.8 21.5H15.2L13 15.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M27 15.5L24.8 21.5H29.2L27 15.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

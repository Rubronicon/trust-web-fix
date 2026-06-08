export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="animate-float"
    >
      <rect width="48" height="48" rx="12" fill="url(#logoGrad)" />
      <path
        d="M12 26C12 22 15 19 19 19H21C22 19 23 19.5 23.5 20.5L25 24"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 26C36 22 33 19 29 19H27C26 19 25 19.5 24.5 20.5L23 24"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 24C23 24 24 27 26 28C28 29 30 28 31 26"
        stroke="#c4b5fd"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18 28L22 32L26 29"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M30 29L26 32L22 29"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="19" cy="17" r="2" fill="#2dd4bf" opacity="0.8" />
      <circle cx="29" cy="17" r="2" fill="#2dd4bf" opacity="0.8" />
      <defs>
        <linearGradient id="logoGrad" x1="4" y1="4" x2="44" y2="44">
          <stop stopColor="#8b5cf6" />
          <stop offset="0.6" stopColor="#6d28d9" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
      </defs>
    </svg>
  );
}

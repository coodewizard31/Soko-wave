function Logo() {
  return (
    <div className="logo" aria-label="SokoMart">
      <svg
        width="148"
        height="42"
        viewBox="0 0 148 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-img"
      >
        {/* "Soko" wordmark */}
        <text
          x="2"
          y="30"
          fill="currentColor"
          fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
          fontSize="24"
          fontWeight="800"
          letterSpacing="-0.03em"
        >
          Soko
        </text>

        {/* Shopping bag handle */}
        <path
          d="M84 13V10C84 5.8 87.8 3 92.5 3C97.2 3 101 5.8 101 10V13"
          stroke="var(--primary)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Shopping bag body */}
        <rect
          x="67"
          y="12"
          width="51"
          height="27"
          rx="7"
          fill="var(--primary)"
        />

        {/* "mart" inside the shopping bag */}
        <text
          x="92.5"
          y="30.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
          fontSize="16"
          fontWeight="800"
          letterSpacing="-0.02em"
        >
          mart
        </text>
      </svg>
    </div>
  );
}

export default Logo;

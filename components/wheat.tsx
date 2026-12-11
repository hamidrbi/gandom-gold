export function WheatReveal() {
  return (
    <svg className="wheat-reveal" viewBox="0 0 64 64" aria-hidden="true">
      <g
        stroke="currentColor"
        fill="none"
        strokeWidth="1.25"
        strokeLinecap="round"
      >
        <path
          className="wheat-line"
          pathLength="1"
          d="M32 56V17m0 14c-10 0-15-6-15-13 9 0 14 5 15 13Zm0 10c-12 0-17-5-17-12 9 0 16 4 17 12Zm0 9c-10 0-16-5-16-12 9 0 15 5 16 12Zm0-19c10 0 15-6 15-13-9 0-14 5-15 13Zm0 10c12 0 17-5 17-12-9 0-16 4-17 12Zm0 9c10 0 16-5 16-12-9 0-15 5-16 12Zm0-25c-7-7-6-15 0-21 6 6 7 14 0 21Z"
        />
      </g>
      <g className="wheat-dust" fill="currentColor">
        <circle cx="7" cy="24" r="1" />
        <circle cx="48" cy="7" r=".8" />
        <circle cx="58" cy="34" r="1.1" />
        <circle cx="11" cy="51" r=".8" />
        <circle cx="46" cy="55" r=".85" />
      </g>
    </svg>
  );
}

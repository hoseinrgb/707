export default function Logo({ compact = false }) {
  return (
    <span className="logo" aria-label="SHOP707">
      <svg className="logo__mark" viewBox="-40 -70 350 308" aria-hidden="true">
        <rect x="-40" y="-70" width="350" height="308" fill="#000000" />
        <g fill="#E11D2E">
          <path d="M138 4C138-36 180-36 180 4" fill="none" stroke="#E11D2E" strokeWidth="11" />
          <path transform="translate(132 0)" d="M0 0H138V29C100 70 70 140 67 208H28C30 145 54 88 92 37H0Z" />
          <path transform="rotate(180 135 104) translate(132 0)" d="M0 0H138V29C100 70 70 140 67 208H28C30 145 54 88 92 37H0Z" />
        </g>
        <path
          transform="translate(135 104) skewX(-18) translate(-135 -104)"
          fill="#FFFFFF"
          fillRule="evenodd"
          d="M103 82a32 32 0 0 1 64 0v44a32 32 0 0 1-64 0ZM124 84v40a11 11 0 0 0 22 0v-40a11 11 0 0 0-22 0Z"
        />
      </svg>
      {!compact && <span className="logo__word" dir="ltr">SHOP707</span>}
    </span>
  );
}

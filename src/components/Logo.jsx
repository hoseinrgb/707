export default function Logo({ compact = false }) {
  return (
    <span className="logo" aria-label="SHOP707">
      <svg className="logo__mark" viewBox="0 0 34 34" aria-hidden="true">
        <polygon points="8,0 34,0 26,34 0,34" fill="var(--c-red)" />
        <polygon points="14,8 27,8 26.2,13.5 19.4,26 13,26 19.6,13.5 13.4,13.5" fill="#fff" />
      </svg>
      {!compact && <span className="logo__word" dir="ltr">SHOP707</span>}
    </span>
  );
}

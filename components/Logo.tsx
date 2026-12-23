/**
 * The JAOCA mark, redrawn as vectors from the original artwork: a black "J"
 * stroke whose foot runs left, beside a burgundy "A" roof with a small
 * oxblood keystone. Drawn on a 720 x 330 grid.
 */

const J = "M405 8h92L281 316c-7 9-16 14-28 14H34C19 330 8 319 8 304v-16c0-15 11-26 26-26h192c9 0 15-4 20-10L405 8Z";
const A_OUTER = "M512 56 720 330H624L512 180 400 330H304L512 56Z";
const KEYSTONE = "M512 258 563 330H461L512 258Z";

export function LogoMark({
  className,
  title = "JAOCA",
  tone = "light",
  animated = false,
}: {
  readonly className?: string;
  readonly title?: string;
  /** "light" draws the J in near-black, for ivory backgrounds; "dark" in ivory. */
  readonly tone?: "light" | "dark";
  readonly animated?: boolean;
}) {
  const id = tone === "dark" ? "ja-d" : "ja-l";
  return (
    <svg
      viewBox="0 0 728 338"
      className={`${className ?? ""} ${animated ? "logo-animated" : ""}`}
      {...(title === "" ? { "aria-hidden": true } : { role: "img", "aria-label": title })}
    >
      <defs>
        <linearGradient id={`${id}-a`} x1="300" y1="60" x2="720" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C8323A" />
          <stop offset="1" stopColor="#8E1D27" />
        </linearGradient>
      </defs>
      <path className="logo-j" d={J} fill={tone === "dark" ? "#F4EEE6" : "#0E0B0C"} />
      <path className="logo-a" d={A_OUTER} fill={`url(#${id}-a)`} />
      <path className="logo-k" d={KEYSTONE} fill="#5A1219" />
    </svg>
  );
}

export function Wordmark({ className, tone = "light" }: { readonly className?: string; readonly tone?: "light" | "dark" }) {
  return (
    <span className={`wordmark ${tone === "dark" ? "wordmark-dark" : ""} ${className ?? ""}`}>
      <LogoMark className="wordmark-mark" tone={tone} title="" />
      <span className="wordmark-text">
        <span className="wordmark-name">JAOCA</span>
        <span className="wordmark-sub">Technologies Ltd</span>
      </span>
    </span>
  );
}

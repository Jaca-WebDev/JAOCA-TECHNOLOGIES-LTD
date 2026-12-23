"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Site-wide behaviour that has no markup of its own:
 * - reveals every `[data-reveal]` element as it scrolls into view;
 * - moves the burgundy spotlight with the pointer (`--mx`, `--my`);
 * - exposes scroll progress as `--progress` for the top bar.
 */
export function SiteBehaviour() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | null = null;
    if (reduced() || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      targets.forEach((el) => observer!.observe(el));
    }

    let frame = 0;
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${event.clientX}px`);
        root.style.setProperty("--my", `${event.clientY}px`);
      });
    };
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
      root.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer?.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

/** A link that leans toward the pointer, then settles back. */
export function Magnetic({
  href,
  className,
  children,
  external = false,
}: {
  readonly href: string;
  readonly className?: string;
  readonly children: ReactNode;
  readonly external?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse" || reduced()) return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) * 0.22;
    const y = (event.clientY - box.top - box.height / 2) * 0.32;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <a
      ref={ref}
      href={href}
      className={`magnetic ${className ?? ""}`}
      onPointerMove={move}
      onPointerLeave={leave}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** A card that tilts in 3D under the pointer, with a light sheen that follows it. */
export function Tilt({ className, children }: { readonly className?: string; readonly children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse" || reduced()) return;
    const box = el.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width;
    const py = (event.clientY - box.top) / box.height;
    el.style.setProperty("--rx", `${(0.5 - py) * 7}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 9}deg`);
    el.style.setProperty("--sx", `${px * 100}%`);
    el.style.setProperty("--sy", `${py * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <div ref={ref} className={`tilt ${className ?? ""}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}

/** The contact address, with a one-tap copy and a polite confirmation for screen readers. */
export function CopyEmail({ email }: { readonly email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <div className="copy-email-wrap">
      <div className="copy-email">
        <a className="copy-email-address" href={`mailto:${email}`} title="Open in your email app">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="copy-email-icon">
            <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{email}</span>
          <span className="sr-only"> (opens your email app)</span>
        </a>
        <button type="button" className="copy-email-button" onClick={copy} aria-describedby="copy-status">
          {copied ? "Copied" : "Copy"}
        </button>
        <span id="copy-status" className="sr-only" aria-live="polite">
          {copied ? "Email address copied" : ""}
        </span>
      </div>
      <p className="copy-email-hint">Tap the address to write to us from your email app, or copy it.</p>
    </div>
  );
}

/** Top navigation: highlights the section in view, collapses to a menu on small screens. */
export function Nav({ items }: { readonly items: readonly { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = items
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span className="menu-toggle-bar" aria-hidden="true" />
        <span className="menu-toggle-bar" aria-hidden="true" />
      </button>
      <nav id="site-menu" className={`site-nav ${open ? "is-open" : ""}`} aria-label="Main">
        <ul>
          {items.map((item, i) => (
            <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
              <a
                href={item.href}
                aria-current={active === item.href ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="nav-index" aria-hidden="true">0{i + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

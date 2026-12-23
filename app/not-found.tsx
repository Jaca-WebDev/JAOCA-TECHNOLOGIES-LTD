import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div>
        <LogoMark tone="dark" title="JAOCA" className="not-found-mark" />
        <p className="not-found-code">404</p>
        <p>This page doesn&rsquo;t exist, or it has moved.</p>
        <a href="/" className="button button-primary">
          Back to JAOCA
        </a>
      </div>
    </main>
  );
}

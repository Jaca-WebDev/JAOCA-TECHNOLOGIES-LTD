import { CopyEmail, Magnetic, Nav } from "@/components/Interactions";
import { LogoMark, Wordmark } from "@/components/Logo";
import { Mark3D } from "@/components/Mark3D";
import { PRODUCTS, type Product } from "@/content/products";
import { site } from "@/site.config";

const NAV = [
  { href: "#products", label: "Products" },
  { href: "#about", label: "About" },
  { href: "#story", label: "Our story" },
  { href: "#founder", label: "Founder" },
  { href: "#contact", label: "Contact" },
] as const;

/** Company facts. Keep these to what can be shown publicly: never the RC number, phone or address. */
const FACTS = [
  { label: "Legal name", value: "JAOCA TECHNOLOGIES LTD" },
  { label: "Founded", value: "September 2026" },
  { label: "Founder", value: "Jesse Charles\u2011Agu" },
  { label: "Registered", value: "Private limited company, Nigeria" },
] as const;

/** The company's milestones, oldest first. Add a line here when something new happens. */
const STORY = [
  {
    when: "September 2026",
    title: "JAOCA is founded",
    body: "Jesse Charles-Agu founds JAOCA TECHNOLOGIES LTD in Nigeria, and work on its first product begins.",
  },
  {
    when: "December 2026",
    title: "TERVORI launches",
    body: "JAOCA's first product goes live at tervori.com.",
  },
  {
    when: "Next",
    title: "More products",
    body: "More products are in development and will be added here as they launch.",
  },
] as const;

export default function Home() {
  const live = PRODUCTS.filter((p) => p.status.toLowerCase() === "live").length;
  return (
    <>
      <header className="site-header">
        <a href="#top" className="brand" aria-label={`${site.name}, back to top`}>
          <Wordmark tone="dark" />
        </a>
        <Nav items={NAV} />
      </header>

      <main id="main">
        {/* HERO */}
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-rings" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow" data-reveal>
                <span className="dot" aria-hidden="true" /> Technology company · Nigeria
              </p>
              <h1 id="hero-title" className="display hero-title">
                <span className="line" data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
                  Products by
                </span>
                <span className="line" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
                  <em>JAOCA.</em>
                </span>
              </h1>
              <p className="hero-lede" data-reveal style={{ "--d": "300ms" } as React.CSSProperties}>
                JAOCA TECHNOLOGIES LTD is a Nigerian technology company. This is the home of everything it makes.
              </p>
              <div className="hero-actions" data-reveal style={{ "--d": "420ms" } as React.CSSProperties}>
                <Magnetic href="#products" className="button button-primary">
                  See the products
                  <Arrow />
                </Magnetic>
                <Magnetic href="#about" className="button button-ghost">
                  About JAOCA
                </Magnetic>
              </div>
            </div>
            <div className="hero-mark" aria-hidden="true">
              <div className="hero-mark-halo" />
              <LogoMark tone="dark" title="" animated className="hero-mark-svg" />
              <Mark3D />
            </div>
          </div>
          <a href="#products" className="scroll-cue">
            <span className="sr-only">Scroll to the products</span>
            <span className="scroll-cue-line" aria-hidden="true" />
          </a>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="section section-dark" aria-labelledby="products-title">
          <div className="container">
            <div className="section-head">
              <p className="section-label section-label-dark" data-reveal>
                <span>01</span> Products
              </p>
              <h2 id="products-title" className="display section-title" data-reveal>
                Our <em>products.</em>
              </h2>
              <p className="section-intro section-intro-dark" data-reveal>
                {live === 1 ? "1 product live" : `${live} products live`}, more on the way.
              </p>
            </div>

            <div className="products">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}

              <article className="product-next" data-reveal aria-labelledby="next-title">
                <span className="product-next-glyph" aria-hidden="true">
                  <LogoMark tone="dark" title="" />
                </span>
                <h3 id="next-title" className="product-next-title">
                  More coming soon
                </h3>
                <p>New products will appear here as they launch.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section section-light" aria-labelledby="about-title">
          <div className="container split">
            <p className="section-label" data-reveal>
              <span>02</span> About
            </p>
            <div>
              <h2 id="about-title" className="display statement" data-reveal>
                A Nigerian technology company with a <em>growing family</em> of products.
              </h2>
              <p className="about-text" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
                JAOCA TECHNOLOGIES LTD is a private limited company, founded in September 2026 by Jesse Charles-Agu and
                registered with Nigeria&rsquo;s official company registry. It creates and owns digital products, each with its
                own name.
              </p>

              <dl className="facts" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
                {FACTS.map((fact) => (
                  <div key={fact.label} className="fact">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section id="story" className="section section-light section-tight-top" aria-labelledby="story-title">
          <div className="container">
            <div className="section-head">
              <p className="section-label" data-reveal>
                <span>03</span> Our story
              </p>
              <h2 id="story-title" className="display section-title" data-reveal>
                So <em>far.</em>
              </h2>
            </div>
            <ol className="timeline">
              {STORY.map((item, i) => (
                <li
                  key={item.title}
                  className={`milestone ${item.when === "Next" ? "milestone-next" : ""}`}
                  data-reveal
                  style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
                >
                  <p className="milestone-when">{item.when}</p>
                  <span className="milestone-dot" aria-hidden="true" />
                  <div>
                    <h3 className="milestone-title">{item.title}</h3>
                    <p className="milestone-body">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FOUNDER */}
        <section id="founder" className="section section-light section-tight-top" aria-labelledby="founder-title">
          <div className="container split">
            <p className="section-label" data-reveal>
              <span>04</span> Founder
            </p>
            <div className="founder" data-reveal>
              <span className="founder-monogram" aria-hidden="true">
                JC
              </span>
              <div>
                <h2 id="founder-title" className="founder-name">
                  Jesse Charles-Agu
                </h2>
                <p className="founder-role">Founder, JAOCA TECHNOLOGIES LTD</p>
                <p className="founder-body">Jesse founded JAOCA in September 2026 and leads the company and its products.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section section-dark contact-info" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div>
              <p className="section-label section-label-dark" data-reveal>
                <span>05</span> Contact
              </p>
              <h2 id="contact-title" className="display section-title" data-reveal>
                Get in <em>touch.</em>
              </h2>
            </div>
            <div className="contact-details" data-reveal>
              <p>For questions about JAOCA or its products, or for press, email us.</p>
              <CopyEmail email={site.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Wordmark tone="dark" />
          <p className="footer-tagline">Products by JAOCA.</p>
          <nav aria-label="Footer" className="footer-nav">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <p className="footer-legal">
            © {site.year} {site.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

function ProductCard({ product }: { readonly product: Product }) {
  const id = `product-${product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const isLive = product.status.toLowerCase() === "live";
  return (
    <article className="tervori-card" aria-labelledby={id} data-reveal>
      {product.image && (
        <img
          className="tervori-card-world"
          src={product.image.src}
          width={product.image.width}
          height={product.image.height}
          alt=""
          loading="lazy"
        />
      )}
      <div className="tervori-card-body">
        <p className="tervori-card-kicker">
          <span className={isLive ? "pill" : "pill pill-soon"}>{product.status}</span>
        </p>
        <h3 id={id} className="tervori-card-logo">
          {product.logo ? (
            <img src={product.logo.src} width={product.logo.width} height={product.logo.height} alt={product.name} />
          ) : (
            <span className="product-name">{product.name}</span>
          )}
        </h3>
        <p className="tervori-card-text">{product.description}</p>
        {product.url && (
          <Magnetic href={product.url} external className="button button-light">
            Visit {new URL(product.url).hostname.replace(/^www\./, "")}
            <Arrow />
          </Magnetic>
        )}
      </div>
    </article>
  );
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M4 10h11m-4-4.5L15.5 10 11 14.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

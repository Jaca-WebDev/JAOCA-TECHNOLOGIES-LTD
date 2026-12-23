import { CopyEmail, Magnetic, Nav, Tilt } from "@/components/Interactions";
import { LogoMark, Wordmark } from "@/components/Logo";
import { Mark3D } from "@/components/Mark3D";
import { site } from "@/site.config";

const NAV = [
  { href: "#studio", label: "Studio" },
  { href: "#build", label: "What we build" },
  { href: "#products", label: "Products" },
  { href: "#approach", label: "Approach" },
  { href: "#contact", label: "Contact" },
] as const;

const CAPABILITIES = [
  {
    title: "Product design",
    body: "We start from the problem, not the feature list: research, flows and interfaces shaped until the product feels obvious to the person using it.",
  },
  {
    title: "Web & mobile engineering",
    body: "Fast, accessible web applications and mobile experiences, built on modern, well-tested foundations that are made to last.",
  },
  {
    title: "Platforms & data",
    body: "Secure back ends, integrations with trusted providers, and data handled carefully, so a product can grow without being rebuilt.",
  },
  {
    title: "Operating what we ship",
    body: "Launch is the start. We run, measure and keep improving our products, and we stand behind them with real support.",
  },
] as const;

const PRINCIPLES = [
  { title: "Build what is real", body: "Every product starts from a problem people actually have, and is judged by whether it solves it." },
  { title: "Earn trust by default", body: "Honest claims, careful handling of data, and nothing shown that we can't back up." },
  { title: "Craft is not optional", body: "Speed matters, and so do the details: performance, accessibility and the feel of every interaction." },
  { title: "Own it end to end", body: "We design, build and operate our products ourselves, so responsibility never gets lost between teams." },
] as const;

const MARQUEE = ["Product design", "Web applications", "Mobile apps", "Platforms", "Integrations", "Data", "Operations"];

export default function Home() {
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
                  We turn ideas into
                </span>
                <span className="line" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
                  <em>working</em> digital
                </span>
                <span className="line" data-reveal style={{ "--d": "280ms" } as React.CSSProperties}>
                  products.
                </span>
              </h1>
              <p className="hero-lede" data-reveal style={{ "--d": "380ms" } as React.CSSProperties}>
                JAOCA designs, builds and operates web and mobile software, online platforms and digital tools for people and
                businesses, from the first sketch to the product in your hand.
              </p>
              <div className="hero-actions" data-reveal style={{ "--d": "480ms" } as React.CSSProperties}>
                <Magnetic href="#build" className="button button-primary">
                  See what we build
                  <Arrow />
                </Magnetic>
                <Magnetic href="#contact" className="button button-ghost">
                  Start a conversation
                </Magnetic>
              </div>
            </div>
            <div className="hero-mark" aria-hidden="true">
              <div className="hero-mark-halo" />
              <LogoMark tone="dark" title="" animated className="hero-mark-svg" />
              <Mark3D />
              <span className="hero-mark-hint">Drag to turn it</span>
            </div>
          </div>
          <a href="#studio" className="scroll-cue">
            <span className="sr-only">Scroll to the studio section</span>
            <span className="scroll-cue-line" aria-hidden="true" />
          </a>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <span key={copy} className="marquee-set">
                {MARQUEE.map((item) => (
                  <span key={item} className="marquee-item">
                    {item}
                    <svg viewBox="0 0 10 10" className="marquee-sep">
                      <path d="M5 0 10 10H0Z" fill="currentColor" />
                    </svg>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* STUDIO */}
        <section id="studio" className="section section-light" aria-labelledby="studio-title">
          <div className="container split">
            <p className="section-label" data-reveal>
              <span>01</span> Studio
            </p>
            <div>
              <h2 id="studio-title" className="display statement" data-reveal>
                A product company, not an agency. We build our own ideas, and we <em>see them through</em>.
              </h2>
              <div className="columns" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
                <p>
                  JAOCA TECHNOLOGIES LTD is a Nigerian technology company. We take ideas from concept to launch and keep
                  running them afterwards, which means we think about the second year of a product as much as the first day.
                </p>
                <p>
                  Each product we make stands on its own name, with its own purpose. What ties them together is how they are
                  made: carefully designed, properly engineered, and honest about what they do.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BUILD */}
        <section id="build" className="section section-light section-tight-top" aria-labelledby="build-title">
          <div className="container">
            <div className="section-head">
              <p className="section-label" data-reveal>
                <span>02</span> What we build
              </p>
              <h2 id="build-title" className="display section-title" data-reveal>
                Everything a product needs, <em>under one roof.</em>
              </h2>
            </div>
            <ol className="capabilities">
              {CAPABILITIES.map((item, i) => (
                <li key={item.title} className="capability" data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                  <span className="capability-index">0{i + 1}</span>
                  <h3 className="capability-title">{item.title}</h3>
                  <p className="capability-body">{item.body}</p>
                  <span className="capability-rule" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="section section-dark" aria-labelledby="products-title">
          <div className="container">
            <div className="section-head">
              <p className="section-label section-label-dark" data-reveal>
                <span>03</span> Products
              </p>
              <h2 id="products-title" className="display section-title" data-reveal>
                Made by JAOCA. <em>Built to be trusted.</em>
              </h2>
            </div>

            <div className="products">
              <Tilt className="product-card" >
                <article aria-labelledby="tervori-title" data-reveal>
                  <div className="product-meta">
                    <span className="pill">Live</span>
                    <span className="product-kind">Business trust platform</span>
                  </div>
                  <h3 id="tervori-title" className="product-name">TERVORI</h3>
                  <p className="product-body">
                    Search any business by name before you buy from it or pay it, and see what can be confirmed: its CAC
                    registration, whether its website, phone, email and bank account are really its own, verified customer
                    reviews, and scam reports from other users.
                  </p>
                  <Magnetic href="https://www.tervori.com" external className="button button-light">
                    Visit tervori.com
                    <Arrow />
                  </Magnetic>
                  <figure className="product-visual" aria-hidden="true">
                    <div className="mock">
                      <div className="mock-search">
                        <span className="mock-search-icon" />
                        <span className="mock-search-text">Search a business by name</span>
                      </div>
                      <ul className="mock-badges">
                        {["Registered with CAC", "Controls its website", "Email verified", "Bank account in its name"].map(
                          (label, i) => (
                            <li key={label} style={{ "--i": i } as React.CSSProperties}>
                              <svg viewBox="0 0 16 16">
                                <path d="M8 1.5 2.75 3.5v4c0 3.2 2.2 5.6 5.25 7 3.05-1.4 5.25-3.8 5.25-7v-4L8 1.5Z" fill="currentColor" opacity=".2" />
                                <path d="m5.6 8 1.7 1.7 3.2-3.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                              {label}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                    <figcaption className="sr-only">Illustration of a TERVORI business check</figcaption>
                  </figure>
                </article>
              </Tilt>

              <article className="product-next" data-reveal style={{ "--d": "140ms" } as React.CSSProperties} aria-labelledby="next-title">
                <span className="product-next-glyph" aria-hidden="true">
                  <LogoMark tone="dark" title="" />
                </span>
                <h3 id="next-title" className="product-next-title">More in development</h3>
                <p>New products are on the drawing board. They&rsquo;ll appear here when they&rsquo;re ready, not before.</p>
              </article>
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section id="approach" className="section section-light" aria-labelledby="approach-title">
          <div className="container split split-sticky">
            <div className="sticky-col">
              <p className="section-label" data-reveal>
                <span>04</span> Approach
              </p>
              <h2 id="approach-title" className="display section-title" data-reveal>
                How we <em>work.</em>
              </h2>
            </div>
            <ol className="principles">
              {PRINCIPLES.map((item, i) => (
                <li key={item.title} className="principle" data-reveal>
                  <span className="principle-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="principle-title">{item.title}</h3>
                    <p className="principle-body">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section section-dark contact" aria-labelledby="contact-title">
          <div className="contact-glow" aria-hidden="true" />
          <div className="container contact-inner">
            <p className="section-label section-label-dark" data-reveal>
              <span>05</span> Contact
            </p>
            <h2 id="contact-title" className="display contact-title" data-reveal>
              Have something worth <em>building?</em>
            </h2>
            <p className="contact-lede" data-reveal>
              Partnerships, product questions or a conversation about what we&rsquo;re making: write to us and a person
              will reply.
            </p>
            <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
              <CopyEmail email={site.email} />
            </div>
            <div data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
              <Magnetic href={`mailto:${site.email}`} className="button button-primary button-lg">
                Write to us
                <Arrow />
              </Magnetic>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Wordmark tone="dark" />
          <p className="footer-tagline">Ideas into working digital products.</p>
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

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11m-4-4.5L15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

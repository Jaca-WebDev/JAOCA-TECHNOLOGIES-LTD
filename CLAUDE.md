# JAOCA TECHNOLOGIES LTD: company website

## Who and what
- JAOCA TECHNOLOGIES LTD is a Nigerian private incorporated company owned by Jesse. It's spelled **JAOCA**, not "JOACA".
- It's a software product company. Its first product is **TERVORI** (https://www.tervori.com), a business trust platform. People search a business by name and see what can be confirmed before buying from or paying it: CAC registration, verified website, phone, email and bank account, customer reviews and scam reports.
- TERVORI lives in `/Users/jaca/Documents/PROJECTS/tervori`. Don't touch that folder from here.
- JAOCA will build more products later, so present JAOCA broadly, with TERVORI as its first product.

## The task: build JAOCA's company website in this folder
The owner's words: make it "very elusive and very design oriented", "very professional", with good primary and secondary colours "revolving around maybe burgundy, black and any other that comes close to it". Add rich human-computer interaction where it helps: motion, hover, scroll-driven effects and micro-interactions. Respect `prefers-reduced-motion`.

### Brand
- Logo references are in this folder:
  - `Screenshot 2026-12-22 at 21.43.58.png`: the 270×206 original.
  - `JAOCA-logo-1024x1024.png`: an enlarged copy, slightly soft.
- The mark is a black "J" stroke joined to a burgundy/red "A" roof shape, with "JAOCA" and "TECHNOLOGIES LTD" below. Recreate it as a clean inline SVG and keep the PNGs only as reference.
- Palette:
  - deep burgundy, close to the logo's red;
  - near-black;
  - a warm ivory/bone neutral;
  - one restrained accent, for example muted rose-gold or an oxblood tint.
- Text contrast must meet WCAG AA.

### Content
One page with smooth section navigation, plus a 404 page.
- **Hero:** "JAOCA turns ideas into working digital products." A Nigerian technology company that designs, builds and operates web and mobile software, online platforms and digital tools for individuals and businesses.
- **Capabilities:** product design, web and mobile engineering, platforms, operations. Write it as a product studio, not an agency for hire.
- **Products:** TERVORI first, then "more in development". Don't invent other products.
- **Approach / values**, and a short company section.
- **Contact:** jesse@tervori.com for now, since the JAOCA domain isn't bought yet. Keep the email in one constant so it's easy to change.
- **Footer:** © 2026 JAOCA TECHNOLOGIES LTD.

### Never
- Don't publish the RC number, a phone number or a street address.
- Don't invent clients, testimonials, team members, statistics or awards.
- Don't deploy, push, create remote repositories, or buy or configure a domain. The owner will buy the domain later. jaoca.com already appears to be registered (owner unknown). jaoca.ng and jaocatech.com are alternatives.

### Technical
- Use a modern stack, for example Next.js or Astro with TypeScript, that can be deployed for free on Vercel.
- The site must:
  - work on screens from 360px wide upwards;
  - be keyboard accessible and use semantic HTML;
  - have good metadata, Open Graph tags and a favicon made from the SVG mark.
- `git init` here and commit your work.
- Run the site locally and check it at mobile and desktop widths.

**Done** means the site builds and runs locally, looks polished at mobile and desktop sizes, and everything is committed. Then report how to run it, plus what the owner still has to decide: the domain and the final email address.

import Image from "next/image";

export default function Intro() {
  return (
    <section className="hero content-width" id="intro" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Software engineer / systems thinker</p>
        <h1 id="intro-title">
          Hi, I&apos;m Shiv.<br />
          <em>I think in systems.</em>
        </h1>
        <p className="hero-description">
          I connect product goals, service design, and delivery to make complex systems reliable and easier to evolve.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-art-offset" aria-hidden="true" />
        <div className="hero-art-frame">
          <span className="hero-art-label" aria-hidden="true"><span /> Fig. 01 / System view</span>
          <svg className="hero-system-map" viewBox="0 0 88 44" fill="none" aria-hidden="true">
            <path d="M7 35h25L50 9h31" stroke="currentColor" strokeWidth="1" />
            <circle cx="7" cy="35" r="3" fill="#211e27" stroke="currentColor" />
            <circle cx="50" cy="9" r="3" fill="#211e27" stroke="currentColor" />
            <circle cx="81" cy="9" r="3" fill="#211e27" stroke="currentColor" />
          </svg>
          <Image
            src="/developer.webp"
            fill
            alt="Illustration of a developer working at a desk"
            className="hero-image"
            sizes="(max-width: 800px) 100vw, 48vw"
            priority
          />
          <span className="hero-art-mark" aria-hidden="true">S / D</span>
        </div>
        <span className="art-caption">Curious by nature. Intentional by design.</span>
      </div>
      <a className="scroll-cue" href="#projects">Scroll to explore <span aria-hidden="true">↓</span></a>
    </section>
  );
}

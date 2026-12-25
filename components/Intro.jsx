import Image from "next/image";

export default function Intro() {
  return (
    <section className="hero content-width" id="intro" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Backend-focused software engineer</p>
        <h1 id="intro-title">
          Hi, I&apos;m Shiv.<br />
          <em>I build for the web.</em>
        </h1>
        <p className="hero-description">
          I build reliable backend systems and thoughtful product journeys across logistics, fintech, and the web.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-art-offset" aria-hidden="true" />
        <div className="hero-art-frame">
          <span className="hero-art-label" aria-hidden="true"><span /> Fig. 01 / The workspace</span>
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

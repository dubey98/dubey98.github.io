import Image from "next/image";

export default function Intro() {
  return (
    <section className="hero content-width" id="intro" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Full stack developer</p>
        <h1 id="intro-title">
          Hi, I&apos;m Shiv.<br />
          <em>I build for the web.</em>
        </h1>
        <p className="hero-description">
          I design and develop scalable, maintainable web applications with a focus on the details that make them feel good to use.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-art-frame">
          <Image
            src="/developer.webp"
            fill
            alt="Illustration of a developer working at a desk"
            className="hero-image"
            sizes="(max-width: 800px) 100vw, 48vw"
            priority
          />
        </div>
        <span className="art-caption">Curious by nature. Intentional by design.</span>
      </div>
      <a className="scroll-cue" href="#projects">Scroll to explore <span aria-hidden="true">↓</span></a>
    </section>
  );
}

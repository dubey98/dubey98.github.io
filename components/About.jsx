import TechTools from "./TechTools";

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="content-width about-grid">
        <div>
          <p className="eyebrow">02 / About me</p>
          <h2 id="about-title">A little about <em>the person</em> behind the code.</h2>
          <a
            className="text-link resume-link"
            href="https://drive.google.com/file/d/1GvIWVj5ikdPM9hTE5GlTMJKhfjuE_FEN/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            View my résumé <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="about-content">
          <p className="about-lead">I&apos;m a software engineer from India who enjoys turning complex problems into useful software people can rely on.</p>
          <p>At Porter, I work on services for logistics. Earlier, I built financing journeys at rupyy, part of CarDekho Group, and web applications at Nagarro.</p>
          <p>I enjoy trying new ideas and seeing how services, data, and interfaces fit together. I care about clear, maintainable code. If you have a project in mind, I&apos;d love to hear about it.</p>
          <div className="skills-block">
            <h3>Languages</h3>
            <TechTools toolsArray={["Kotlin", "Java", "js", "c#", "sql"]} />
          </div>
          <div className="skills-block">
            <h3>Technologies</h3>
            <TechTools toolsArray={["Kafka", "Kubernetes", "GCP", "react", "nodejs", "MySQL", ".net"]} />
          </div>
        </div>
      </div>
    </section>
  );
}

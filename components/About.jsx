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
          <p className="about-lead">I&apos;m a web developer from India who enjoys turning complex problems into clear, useful experiences.</p>
          <p>I have worked with CarDekho, designing and developing web applications and the infrastructure that supports them.</p>
          <p>I enjoy trying new ideas and building with React, Firebase, and Node.js. If you have a project in mind, I&apos;d love to hear about it.</p>
          <div className="skills-block">
            <h3>Languages</h3>
            <TechTools toolsArray={["js", "c++", "c#", "sql"]} />
          </div>
          <div className="skills-block">
            <h3>Technologies</h3>
            <TechTools toolsArray={["react", "nodejs", "firebase", ".net", "sqlserver", "mongodb", "tailwind"]} />
          </div>
        </div>
      </div>
    </section>
  );
}

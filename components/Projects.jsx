import Image from "next/image";
import TechTools from "./TechTools";

export default function Projects({ projects }) {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="content-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2 id="projects-title">Things I&apos;ve <em>built.</em></h2>
          </div>
          <p>A selection of projects across commerce, planning, and hospitality.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.projectNo}>
              <div className="project-image-wrap">
                <Image
                  src={project.images[0].src}
                  alt={project.images[0].alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                  className="project-image"
                />
                <span className="project-number">{project.projectNo} / 03</span>
              </div>
              <div className="project-content">
                <p className="eyebrow">Featured project</p>
                <h3>{project.title}</h3>
                <div className="project-description">
                  {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <TechTools toolsArray={project.toolsArray} />
                <div className="project-actions">
                  <a className="button button-outline" href={project.demoLink} target="_blank" rel="noreferrer">
                    Live demo <span aria-hidden="true">↗</span>
                  </a>
                  <a className="text-link" href={project.githubLink} target="_blank" rel="noreferrer">
                    View code <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

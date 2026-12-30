const experience = [
  {
    company: "Porter",
    context: "Logistics",
    role: "SDE III · previously SDE II",
    period: "Nov 2024 — Present",
    description:
      "Building high-performance services for allocation and pricing in a large-scale logistics platform.",
    tools: ["Kotlin", "Java", "Kafka", "Kubernetes", "GCP"],
  },
  {
    company: "rupyy",
    context: "CarDekho Group · Fintech",
    role: "Software Developer II · previously Software Engineer",
    period: "Feb 2022 — Oct 2024",
    description:
      "Developed two-wheeler loan journeys, customer onboarding, data security, and React interfaces for vehicle financing.",
    tools: ["JavaScript", "React", "MySQL", "Product engineering"],
  },
  {
    company: "Nagarro",
    context: "Digital engineering",
    role: "Associate Engineer",
    period: "Oct 2020 — Jan 2022",
    description:
      "Built .NET application flows and C# webforms, then developed SQL procedures for complex business logic.",
    tools: [".NET", "C#", "SQL", "Web applications"],
  },
];

const expertise = [
  {
    number: "01",
    title: "System design",
    description:
      "I connect service boundaries and data flows to build reliable software that can grow.",
  },
  {
    number: "02",
    title: "Cloud-native delivery",
    description:
      "Hands-on work with Kafka, Kubernetes, and GCP to run business-critical services.",
  },
  {
    number: "03",
    title: "Product engineering",
    description:
      "I connect business needs with technical decisions across fintech workflows, interfaces, and data.",
  },
];

export default function Work() {
  return (
    <section className="section work-section" id="projects" aria-labelledby="work-title">
      <div className="content-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / Work</p>
            <h2 id="work-title">Experience that <em>builds.</em></h2>
          </div>
          <p>Building services and product journeys for logistics and fintech, with attention to reliability and scale.</p>
        </div>

        <div className="work-heading-row">
          <h3>Where I&apos;ve worked</h3>
          <span>2020 — Present</span>
        </div>
        <div className="work-timeline">
          {experience.map((job, index) => (
            <article className="work-entry" key={job.company}>
              <div className="work-entry-index">0{index + 1}</div>
              <div className="work-entry-company">
                <h4>{job.company}</h4>
                <p>{job.context}</p>
              </div>
              <div className="work-entry-detail">
                <div className="work-entry-meta">
                  <h5>{job.role}</h5>
                  <span>{job.period}</span>
                </div>
                <p>{job.description}</p>
                <ul className="tech-list" aria-label={`${job.company} technologies`}>
                  {job.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="expertise-heading">
          <p className="eyebrow">What I bring</p>
          <h3>Areas of <em>expertise.</em></h3>
        </div>
        <div className="expertise-grid">
          {expertise.map((area) => (
            <article className="expertise-card" key={area.number}>
              <span>{area.number} / 03</span>
              <h4>{area.title}</h4>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
        <a className="text-link work-profile-link" href="https://www.linkedin.com/in/shiv-dubey/" target="_blank" rel="noreferrer">
          Full experience on LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

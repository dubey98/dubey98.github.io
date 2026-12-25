const labels = {
  react: "React", nodejs: "Node.js", js: "JavaScript", mongodb: "MongoDB",
  sqlserver: "SQL Server", firebase: "Firebase", tailwind: "Tailwind CSS",
  "c++": "C++", "c#": "C#", sql: "SQL", ".net": ".NET",
};

export default function TechTools({ toolsArray }) {
  return (
    <ul className="tech-list" aria-label="Technologies">
      {toolsArray.map((tool) => <li key={tool}>{labels[tool] || tool}</li>)}
    </ul>
  );
}

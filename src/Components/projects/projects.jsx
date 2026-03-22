import './projects.css';

export default function Projects() {
  const projectsList = [
    "Minecraft clone",
    "Ai assistant",
    "Telegram bots"
  ];

  return (
    <section className="section-card" id='projects'>
      <h2 className="section-title">Loyihalar</h2>
      <div className="projects-grid">
        {projectsList.map((name, index) => (
          <div key={index} className="project-box">
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}
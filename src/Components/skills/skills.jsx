import './skills.css';

export default function Skills() {
  const skillsList = ["HTML", "CSS", "JavaScript", "React", "Python"];

  return (
    <section className="section-card" id='skills'>
      <h2 className="section-title">Ko'nikmalar</h2>
      <div className="skills-container">
        {skillsList.map((skill, index) => (
          <div key={index} className="skill-item">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
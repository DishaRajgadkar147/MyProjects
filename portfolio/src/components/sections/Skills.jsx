const Skills = () => {
  return (
    <section id="skills" className="section">
      <h2 className="sectionTitle">Skills</h2>

      <div className="skillsContainer">
        
        {["Java", "JavaScript", "React", "Node.js", "Spring Boot"].map((skill) => (
          <span className="skillTag" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;
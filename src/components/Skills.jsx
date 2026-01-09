import { useEffect } from "react";
import { skills } from "../Data/arrStore";

function Skills(darkMode) {
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
        }
      });
    });

    document.querySelectorAll(".skill-fill").forEach((el) => obs.observe(el));
  }, []);

  return (
    <section
      id="skills"
      className={`py-5 bg-${darkMode ? "light-mode " : "dark-mode"}`}
    >
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">My Skills</h2>

        <div className="row g-4">
          {skills.map((skill, i) => (
            <div className="col-md-4" key={i}>
              <div className="skill-card glass-effect shadow-sm p-4 rounded text-center">
                <div className="img-wrap mx-auto mb-3 bg-light">
                  <img src={skill.img} alt={skill.name} className="skill-img " />
                </div>

                <h5 className={`fw-semibold text-${darkMode ? "dark" : "light"}`}>{skill.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

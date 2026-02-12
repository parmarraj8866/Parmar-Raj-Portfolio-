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
    <section id="skills" className="py-5 bg-dark text-light">
      <div className="container-lg">
        <div className="text-center mb-5 fade-in">
          <h2 className="fw-bold">My Technical Skills</h2>
          <div className="underline mx-auto"></div>
          <p className="lead mt-4 text-light-50">
            Tools & Technologies I Master
          </p>
        </div>

        <div className="row g-4">
          {skills.map((skill, i) => (
            <div className="col-md-4 col-lg-3" key={i}>
              <div className="glass-effect shadow-sm p-4 rounded-4 text-center h-100 d-flex flex-column align-items-center">
                <div className="img-wrap mx-auto mb-4">
                  <img src={skill.img} alt={skill.name} className="skill-img" />
                </div>

                <h5 className="fw-800 text-light">{skill.name}</h5>
                <p className="text-light-50 small mt-2">Expert Level</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          <div className="col-md-8 mx-auto">
            <h4 className="fw-800 mb-4 mt-5">
              Proficiency in Key Technologies
            </h4>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <strong>React & JavaScript</strong>
                <span>95%</span>
              </div>
              <div className="progress" role="progressbar">
                <div
                  className="progress-bar"
                  style={{ width: "95%" }}
                  data-width="95%"
                ></div>
              </div>
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <strong>Node.js & Express</strong>
                <span>85%</span>
              </div>
              <div className="progress" role="progressbar">
                <div
                  className="progress-bar"
                  style={{ width: "85%" }}
                  data-width="85%"
                ></div>
              </div>
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <strong>MongoDB & Databases</strong>
                <span>80%</span>
              </div>
              <div className="progress" role="progressbar">
                <div
                  className="progress-bar"
                  style={{ width: "80%" }}
                  data-width="80%"
                ></div>
              </div>
            </div>

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <strong>CSS & Bootstrap</strong>
                <span>90%</span>
              </div>
              <div className="progress" role="progressbar">
                <div
                  className="progress-bar"
                  style={{ width: "90%" }}
                  data-width="90%"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

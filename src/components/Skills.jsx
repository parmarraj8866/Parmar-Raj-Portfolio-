import { useEffect } from "react";

function Skills() {
  const skills = [
    {
      name: "CSS",
      level: "90%",
      img: "https://cdn-icons-png.flaticon.com/512/732/732212.png",
    },
    {
      name: "CSS",
      level: "90%",
      img: "https://cdn-icons-png.flaticon.com/512/732/732190.png",
    },
    {
      name: "JavaScript",
      level: "85%",
      img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
    },
    {
      name: "React",
      level: "80%",
      img: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png",
    },
    {
      name: "Bootstrap",
      level: "80%",
      img: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png",
    },
    {
      name: "Node.js",
      level: "70%",
      img: "https://cdn-icons-png.flaticon.com/512/919/919825.png",
    },
    {
      name: "C++",
      level: "75%",
      img: "https://cdn-icons-png.flaticon.com/512/6132/6132222.png",
    },
    {
      name: "jQuery",
      level: "75%",
      img: "https://cdn-icons-png.flaticon.com/512/919/919831.png",
    },
  ];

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
    <section id="skills" className="py-5 modern-skill-section">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">My Skills</h2>

        <div className="row g-4">
          {skills.map((skill, i) => (
            <div className="col-md-4" key={i}>
              <div className="skill-card glass-effect shadow-sm p-4 rounded text-center">
                <div className="img-wrap mx-auto mb-3">
                  <img src={skill.img} alt={skill.name} className="skill-img" />
                </div>

                <h5 className="fw-semibold">{skill.name}</h5>

                <div className="progress mt-3">
                  <div
                    className="progress-bar skill-fill"
                    role="progressbar"
                    style={{ width: "0%" }}
                    data-width={skill.level}
                  >
                    {skill.level}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

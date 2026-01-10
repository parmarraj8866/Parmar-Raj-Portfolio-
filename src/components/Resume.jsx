import { useEffect } from "react";
import { education } from "../Data/arrStore";
import myimage from "../../public/MyImage.jpeg";
import myResume from "../../public/Full Stack Developer - RAJ.pdf";

function Resume({ darkMode }) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.2 }
    );

    document
      .querySelectorAll(".timeline-card")
      .forEach((el) => observer.observe(el));
  }, []);

  return (
    <section
      id="resume"
      className={`section py-5 bg-${darkMode ? "light-mode" : "dark-mode"}`}
    >
      <div className="container">
        <h2 className="text-center mb-5">Education</h2>

        <div className="row g-4">
          {education.map((edu, index) => (
            <div key={index} className="col-md-6">
              <div className="timeline-card p-4 bg-white rounded shadow-sm d-flex align-items-start gap-3">
                <img
                  src={edu.img}
                  alt={edu.degree}
                  className="timeline-img rounded-circle"
                />
                <div className="text-dark">
                  <h5>{edu.degree}</h5>
                  <small className="text-muted">
                    {edu.school} — {edu.period}
                  </small>
                  <p className="mb-0">{edu.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center my-5">
          <img
            src={myimage}
            alt="Resume Preview"
            className="img-fluid shadow-lg"
            style={{
              width: "250px",
              height: "250px",
              objectFit: "cover",
              borderRadius: "50%",
            }}
          />
        </div>

        <div className="text-center">
          <a href={myResume} className="btn btn-primary btn-lg" download>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;

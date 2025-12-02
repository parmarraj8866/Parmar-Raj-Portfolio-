import { useEffect } from "react";
import { education } from "../Data/arrStore";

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
                <div>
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
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Resume Preview"
            className="img-fluid rounded shadow-lg"
            style={{ maxWidth: "300px" }}
          />
        </div>

        <div className="text-center">
          <a
            href="../assets/Raj--FulstackDeveloper.pdf"
            className="btn btn-primary btn-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;

import { useEffect } from "react";
import { education } from "../Data/arrStore";
import myimage from "../../public/MyImage.jpeg";
import myResume from "../../public/Original FSD Resume Raj.pdf";

function Resume({ darkMode }) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.2 },
    );

    document
      .querySelectorAll(".timeline-card")
      .forEach((el) => observer.observe(el));
  }, []);

  return (
    <section id="resume" className="section py-5 bg-light">
      <div className="container-lg">
        <div className="text-center mb-5 fade-in">
          <h2 className="fw-bold">Education & Certificate </h2>
          <div className="underline mx-auto"></div>
        </div>

        <div className="row g-4 mb-5">
          {education.map((edu, index) => (
            <div key={index} className="col-md-6">
              <div className="timeline-card p-4 rounded-4 shadow-sm d-flex align-items-start gap-4">
                <img
                  src={edu.img}
                  alt={edu.degree}
                  className="timeline-img rounded-3"
                />
                <div className="flex-grow-1">
                  <h5 className="fw-800 mb-2">{edu.degree}</h5>
                  <small className="text-muted d-block mb-3">
                    <i className="bi bi-building me-2"></i>
                    {edu.school}
                  </small>
                  <small className="text-muted d-block mb-3">
                    <i className="bi bi-calendar-event me-2"></i>
                    {edu.period}
                  </small>
                  <p className="mb-0 text-dark">{edu.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row my-5">
          <div className="col-12">
            <hr style={{ borderColor: "rgba(99, 102, 241, 0.2)" }} />
          </div>
        </div>

        <div className="text-center my-5">
          <h4 className={`fw-800 mb-4 ${darkMode ? 'text-light' : 'text-dark'}`}>Ready to work together?</h4>
          <img
            src={myimage}
            alt="Resume Preview"
            className="img-fluid shadow-lg"
            style={{
              width: "200px",
              height: "200px",
              objectFit: "cover",
              borderRadius: "20px",
              border: "4px solid rgba(99, 102, 241, 0.3)",
              marginBottom: "2rem",
            }}
          />
          <br />
          <a href={myResume} className="btn btn-primary btn-lg fw-600" download>
            📄 Download My Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;

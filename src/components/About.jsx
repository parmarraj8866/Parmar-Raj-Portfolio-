function About({ darkMode }) {
  return (
    <section id="about" className="section py-5 bg-light">
      <div className="container-lg">
        <div className="text-center mb-5 fade-in">
          <h2 className="fw-bold">About Me</h2>
          <div className="underline mx-auto"></div>
        </div>

        <div
          className={`row align-items-center g-5 ${darkMode ? "dark-mode" : "light-mode"}`}
        >
          <div className="col-lg-6 slide-in-left">
            <h3 className="fw-800 mb-4 fs-3">Who I Am</h3>

            <p className="lead mb-4 lh-lg">
              I'm a passionate Full Stack Developer with expertise in building
              dynamic and responsive web applications. I combine front-end
              creativity with backend efficiency to deliver complete, scalable
              solutions. My goal is to transform complex problems into elegant,
              user-centric applications.
            </p>

            <ul className="list-unstyled mb-5 about-list">
              <li className="d-flex align-items-center">
                <i
                  className="bi bi-lightning-fill text-primary me-3"
                  style={{ fontSize: "1.5rem" }}
                ></i>
                <span>Started learning to code out of pure curiosity</span>
              </li>
              <li className="d-flex align-items-center">
                <i
                  className="bi bi-code-square text-primary me-3"
                  style={{ fontSize: "1.5rem" }}
                ></i>
                <span>
                  Comfortable with JavaScript, React, Node.js, Express & MongoDB
                </span>
              </li>
              <li className="d-flex align-items-center">
                <i
                  className="bi bi-hammer text-primary me-3"
                  style={{ fontSize: "1.5rem" }}
                ></i>
                <span>
                  Enjoy building real projects and solving practical problems
                </span>
              </li>
            </ul>

            <a href="#skills" className="btn btn-primary btn-lg fw-600">
              ⚙️ View My Skills
            </a>
          </div>

          <div className="col-lg-6 slide-in-right text-center">
            <div className="position-relative d-inline-block">
              <div
                className="position-absolute"
                style={{
                  width: "300px",
                  height: "300px",
                  background: "linear-gradient(135deg, #6366f1, #ec4899)",
                  borderRadius: "20px",
                  opacity: "0.1",
                  transform: "rotate(45deg)",
                  zIndex: "-1",
                }}
              ></div>
              <div
                className="card border-0 shadow-lg"
                style={{ background: "rgba(255, 255, 255, 0.95)" }}
              >
                <div className="card-body p-5">
                  <h5 className="card-title fw-800 mb-4">Quick Facts</h5>

                  <div className="mb-4">
                    <p className="text-muted mb-2">Experience</p>
                    <h6 className="fw-800">Full Stack Development</h6>
                  </div>

                  <div className="mb-4">
                    <p className="text-muted mb-2">Focus</p>
                    <h6 className="fw-800">React & MERN Stack</h6>
                  </div>

                  <div>
                    <p className="text-muted mb-2">Goal</p>
                    <h6 className="fw-800">Build Scalable Solutions</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

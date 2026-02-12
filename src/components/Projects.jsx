import { projects } from "../Data/arrStore";

function Projects({darkMode}) {
  return (
    <section id="projects" className={`section py-5 ${darkMode ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
      <div className="container-lg">
        <div className="text-center mb-5 fade-in">
          <h2 className="fw-bold">My Projects</h2>
          <div className="underline mx-auto"></div>
          <p className="lead mt-4">Cutting-edge projects showcasing full-stack expertise</p>
        </div>

        <div className="row g-4">
          {projects.map((p, i) => (
            <div key={i} className={`col-md-6 col-lg-4 ${darkMode ? 'dark-mode' : 'light-mode text-dark'}`} >
              <div className="card shadow-sm border-0 project-card h-100">
                <div className="position-relative overflow-hidden" style={{ height: "220px" }}>
                  <img
                    src={p.img}
                    className="card-img-top w-100 h-100"
                    style={{
                      objectFit: "cover",
                    }}
                    alt={p.title}
                  />
                  <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: "rgba(0,0,0,0)" }}>
                  </div>
                </div>

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-800 mb-3">{p.title}</h5>
                  
                  <div className="mb-3">
                    <span className="badge bg-primary me-2 mb-2">
                      {p.tech.split(",")[0].trim()}
                    </span>
                    {p.tech.split(",").length > 1 && (
                      <span className="badge bg-secondary">
                        +{p.tech.split(",").length - 1} more
                      </span>
                    )}
                  </div>
                  
                  <p className="card-text flex-grow-1 text-muted">{p.desc}</p>

                  <div className="mt-auto d-flex gap-2">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark flex-grow-1 fw-600 pt-2"
                    >
                      <i className="bi bi-github me-2 "></i>GitHub
                    </a>

                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary flex-grow-1 fw-600"
                    >
                      <i className="bi bi-box-arrow-up-right me-2"></i>Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg fw-600">
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;

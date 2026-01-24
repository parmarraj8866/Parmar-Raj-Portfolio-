import { projects } from "../Data/arrStore";

function Projects(darkMode) {
  return (
    <section
      id="projects"
      className={`section py-5 bg-${darkMode ? "light-mode" : "dark-mode"}`}
    >
      <div className="container">
        <h2 className="text-center mb-4">My Projects</h2>

        <div className="row g-4 justify-content-center">
          {projects.map((p, i) => (
            <div key={i} className="col-md-4 ">
              <div className="card shadow-sm border-0 project-card ">
                <img
                  src={p.img}
                  style={{
                    objectFit: "cover",
                    width: "100%",
                    height: "200px",
                  }}
                  className="card-img-top border rounded-2"
                  alt={p.title}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.title}</h5>
                  {/* <small className=" mb-2">
                    <strong >Tech :</strong> {p.tech}
                  </small> */}
                  <small className="text-muted mb-2 fs-6">
                  {p.tech}
                  </small>
                  
                  <p className="card-text flex-grow-1">{p.desc}</p>
                  <div className="mt-3 d-flex justify-content-between">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark"
                    >
                      GitHub
                    </a>

                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Live
                    </a>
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

export default Projects;

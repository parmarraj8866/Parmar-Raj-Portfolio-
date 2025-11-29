function Projects() {
  const projects = [
    {
      title: "Coffee Website",
      desc: "A modern website for coffee shop with responsive design and interactive UI.",
      img: "https://via.placeholder.com/400x250?text=Todo+List+App",
      live: "#",
      github: "#",
    },
    {
      title: "Todo List App",
      desc: "A simple and functional todo list app built with React for task management.",
      img: "https://via.placeholder.com/400x250?text=Todo+List+App",
      live: "#",
      github: "#",
    },
    {
      title: "Note Taking App",
      desc: "Create, edit, and organize notes in a clean interface using React.",
      img: "https://via.placeholder.com/400x250?text=Note+App",
      live: "#",
      github: "#",
    },
    {
      title: "Weather App",
      desc: "A real-time weather app showing forecast, temperature, and conditions.",
      img: "https://via.placeholder.com/400x250?text=Weather+App",
      live: "#",
      github: "#",
    },
    {
      title: "Portfolio App",
      desc: "Showcase your work and skills with a dynamic portfolio web app.",
      img: "https://via.placeholder.com/400x250?text=Portfolio+App",
      live: "#",
      github: "#",
    },
    {
      title: "Blog Platform",
      desc: "A fully functional blog platform built with React and Node.js.",
      img: "https://via.placeholder.com/400x250?text=Blog+Platform",
      live: "#",
      github: "#",
    },
  ];

  return (
    <section id="projects" className="section py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4">Projects</h2>
        <p className="text-center mb-5">
          Some of my recent projects demonstrating different skills.
        </p>

        <div className="row g-4">
          {projects.map((p, i) => (
            <div key={i} className="col-md-4">
              <div className="card h-100 shadow-sm border-0 project-card">
                <img
                  src={p.img}
                  width={"250px"}
                  height={"250px"}
                  className="card-img-top py-2"
                  alt={p.title}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.title}</h5>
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

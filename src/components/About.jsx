function About() {
  return (
    <section id="about" className="section py-5">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5 fade-in">
          <h2 className="fw-bold">About Me</h2>
          <div className="underline mx-auto"></div>
        </div>

        <div className="row align-items-center">
          {/* IMAGE */}
          <div className="col-md-6 mb-4 slide-in-left text-center">
            <img
              src="https://t4.ftcdn.net/jpg/02/14/74/61/360_F_214746128_31JkeaP6rU0NzzzdFC4khGkmqc8noe6h.jpg"
              alt="About"
              className="img-fluid rounded shadow-lg about-img"
            />
          </div>

          {/* TEXT */}
          <div className="col-md-6 slide-in-right">
            <h3 className="fw-bold mb-3">Who I Am</h3>

            <p className="lead mb-4">
              I am a Fullstack Developer with a passion for creating dynamic and
              responsive web applications. I have experience in both frontend
              and backend technologies, allowing me to build complete solutions
              from scratch. My goal is to deliver high-quality software that
              meets the needs of users and businesses alike. I enjoy turning
              complex problems into simple, elegant solutions and always aim to
              write clean, efficient code. With a continuous learning mindset, I
              stay updated with the latest tools and technologies to provide the
              best results. Let's work together to bring ideas to life with
              powerful, user-centric applications.
            </p>

            <ul className="list-unstyled mb-4 about-list">
              <li>
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                Started coding early
              </li>
              <li>
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                Skilled in JavaScript & React
              </li>
              <li>
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                Worked on real world projects
              </li>
            </ul>

            <a href="#skills" className="btn btn-primary btn-lg">
              View Skills
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

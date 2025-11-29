import { useEffect, useState } from "react";

function Home() {
  const roles = [
    "Fullstack Developer",
    "Frontend Developer",
    "UI/UX Designer",
    "Web Developer",
  ];

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setFade(true);
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="section d-flex align-items-center py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* TEXT */}
          <div className="col-md-6 mb-4 slide-in-left">
            <h1 className="display-4 fs-1 fw-bold mb-3">
              I am{" "}
              <span
                className={`text-primary fs-1 role-text ${
                  fade ? "fade-show" : "fade-hide"
                }`}
              >
                {roles[index]}
              </span>
            </h1>

            <p className="lead mb-4 fade-in">
              I build clean, responsive and modern digital experiences. I focus
              on simple UI, strong usability and scalable front-end code.
            </p>

            <div className="mt-4">
              <a href="#contact" className="btn btn-primary btn-lg me-3">
                Hire Me
              </a>

              <a href="#contact" className="btn btn-primary btn-lg">
                Contact Me
              </a>
            </div>
          </div>

          <div className="col-md-6 text-center slide-in-right">
            <img
              src="https://t4.ftcdn.net/jpg/02/14/74/61/360_F_214746128_31JkeaP6rU0NzzzdFC4khGkmqc8noe6h.jpg"
              className="img-fluid rounded shadow-lg hero-img"
              alt="Developer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;

import { useEffect, useState } from "react";
import myimage from "../../public/MyImage.jpeg";

function Home() {
  const roles = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Frontend Specialist",
    "Backend Developer",
    "Web Application Developer",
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
              src={myimage}
              style={{
                width: "500px",
                height: "400px",
                objectFit: "cover",
              }}
              className="img-fluid rounded-4 shadow-lg hero-img"
              alt="Developer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;

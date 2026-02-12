import { useEffect, useState } from "react";
import myimage from "../../public/MyImage.jpeg";

function Home() {
  const roles = [
    "Full Stack Developer",
    "Frontend Specialist",
    "Backend Developer",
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
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="section d-flex align-items-center pt-5 mt-5"
      style={{ background: "var(--gradient-1)" }}
    >
      <div className="container-lg">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 mb-4 slide-in-left">
            <h1
              className="display-3 fw-800 mb-4 text-white"
              style={{ letterSpacing: "-1px" }}
            >
              I'm{" "}
              <span
                className={`role-text ${fade ? "fade-show" : "fade-hide"}`}
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "800",
                  background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {roles[index]}
              </span>
            </h1>

            <p className="lead mb-4 fade-in text-white fs-5">
              I craft clean, responsive, and modern digital experiences. I focus
              on simple UI, strong usability, and scalable front-end
              architecture.
            </p>

            <div className="mt-5 d-flex gap-3 flex-wrap">
              <a href="#contact" className="btn btn-primary btn-lg fw-600">
                🚀 Hire Me
              </a>

              <a
                href="#contact"
                className="btn btn-outline-light btn-lg fw-600"
              >
                💬 Get In Touch
              </a>
            </div>

            <div className="mt-5">
              <p className="text-white-50">Scroll to explore more →</p>
            </div>
          </div>

          <div className="col-lg-6 text-center slide-in-right">
            <div className="position-relative d-inline-block float">
              <img
                src={myimage}
                className="img-fluid rounded-4 shadow-lg hero-img glow"
                alt="Developer"
                style={{
                  width: "100%",
                  maxWidth: "400px",
                  height: "auto",
                  objectFit: "cover",
                }}
              />
              <div
                className="position-absolute"
                style={{
                  top: "-20px",
                  right: "-20px",
                  width: "100px",
                  height: "100px",
                  background: "linear-gradient(135deg, #ec4899, #f59e0b)",
                  borderRadius: "50%",
                  opacity: "0.2",
                  filter: "blur(30px)",
                  zIndex: "-1",
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;

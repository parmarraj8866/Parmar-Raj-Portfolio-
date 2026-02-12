import { contactDetails } from "../Data/arrStore";

function Contact({ darkMode }) {
  return (
    <section id="contact" className="section bg-dark text-light py-5">
      <div className="container-lg">
        <div className="text-center mb-5 fade-in">
          <h2 className="fw-bold">Get In Touch</h2>
          <div className="underline mx-auto"></div>
          <p className="lead mt-4">
            Let's connect and create something amazing together
          </p>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-lg-8 mx-auto">
            <div className="contact-info">
              {contactDetails.map((item, index) => (
                <div
                  key={index}
                  className="d-flex justify-content-between align-items-center p-4 border rounded-3 mb-3 bg-dark"
                  style={{ borderColor: "rgba(99, 102, 241, 0.3)" }}
                >
                  <div>
                    <strong className="text-light">{item.label}</strong>
                  </div>
                  <span className="text-light-50">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="text-center mb-5">
              <h4 className="fw-800 mb-4">Connect With Me</h4>
              <div className="social-icons">
                <a
                  href="https://github.com/parmarraj8866"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="GitHub"
                >
                  <i className="bi bi-github"></i>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="LinkedIn"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="Twitter"
                >
                  <i className="bi bi-twitter"></i>
                </a>
                <a
                  href="mailto:rajparmar112005@gmail.com"
                  className="social-icon"
                  title="Email"
                >
                  <i className="bi bi-envelope"></i>
                </a>
              </div>
            </div>

            <div className="text-center">
              <a
                href="mailto:rajparmar112005@gmail.com"
                className="btn btn-primary btn-lg fw-600 contact-btn"
              >
                📧 Send Me an Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

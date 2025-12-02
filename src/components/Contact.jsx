function Contact({ darkMode }) {
  const socialLinks = [
    { icon: "bi-github", url: "https://github.com/yourusername" },
    { icon: "bi-linkedin", url: "https://linkedin.com/in/yourusername" },
    { icon: "bi-instagram", url: "https://instagram.com/yourusername" },
    { icon: "bi-twitter", url: "https://twitter.com/yourusername" },
    { icon: "bi-facebook", url: "https://facebook.com/yourusername" },
  ];

  return (
    <section
      id="contact"
      className={`section py-5 bg-${darkMode ? "light-mode" : "dark-mode"}`}
    >
      <div className="container">
        <h2 className="text-center mb-4">Contact Me</h2>

        <div className="d-flex justify-content-center align-items-center gap-4 mb-5 social-icons">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon d-flex justify-content-center align-items-center"
            >
              <i className={`bi ${social.icon}`}></i>
            </a>
          ))}
        </div>

        <form className="contact-form mx-auto" style={{ maxWidth: "600px" }}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Your Name"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="Your Email"
              required
            />
          </div>

          <div className="mb-3">
            <textarea
              className="form-control form-control-lg"
              rows="5"
              placeholder="Your Message"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 contact-btn"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;

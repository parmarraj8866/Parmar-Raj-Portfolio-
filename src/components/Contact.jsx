import { contactDetails } from "../Data/arrStore";

function Contact({ darkMode }) {
  return (
    <section
      id="contact"
      className={`section py-5 bg-${darkMode ? "light-mode" : "dark-mode"}`}
    >
      <div className="container text-center">
        <h2 className="mb-4">Contact Me</h2>

        <div className="contact-info mx-auto" style={{ maxWidth: "500px" }}>
          {contactDetails.map((item, index) => (
            <div
              key={index}
              className="d-flex justify-content-between align-items-center p-3 border rounded mb-3"
            >
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>

        <a
          href="mailto:your-email@example.com"
          className="btn btn-primary btn-lg mt-3"
        >
          Send Email
        </a>
      </div>
    </section>
  );
}

export default Contact;

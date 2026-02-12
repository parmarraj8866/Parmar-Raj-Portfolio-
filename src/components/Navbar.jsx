function Navbar({ toggleDarkMode, darkMode }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top border-bottom border-1">
      <div className="container-lg">
        <a className="navbar-brand" href="#home">
          ✨ Raj's Portfolio
        </a>

        <button
          className="navbar-toggler border-light"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <a className="nav-link fw-600" href="#home">
                🏠 Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-600" href="#about">
                👤 About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-600" href="#skills">
                ⚙️ Skills
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-600" href="#projects">
                💼 Projects
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-600" href="#contact">
                📧 Contact
              </a>
            </li>

            <li className="nav-item">
              <button
                className="btn btn-outline-light ms-2"
                onClick={toggleDarkMode}
                title="Toggle dark/light mode"
              >
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;

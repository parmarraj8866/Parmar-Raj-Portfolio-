import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./Css/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Resume from "./components/Resume";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.className = darkMode ? "light-mode" : "dark-mode";
  };

  return (
    <>
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      <Home />
      <About />
      <Skills mode={darkMode} />
      <Projects mode={darkMode} />
      <Contact mode={darkMode} />
      <Resume mode={darkMode} />
    </>
  );
}

export default App;

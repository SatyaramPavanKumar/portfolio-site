import ThemeSwitcher from "../ThemeSwitcher";
import "../../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#hero" className="logo">
        Pavan
      </a>

      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#interests">Interests</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <ThemeSwitcher />
    </nav>
  );
}

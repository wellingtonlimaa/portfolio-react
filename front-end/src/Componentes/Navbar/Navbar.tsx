import "./Navbar.css";
import Logo from "../Logo/Logo";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Logo />

        <ul className="nav-links">
          <li><a href="#home">Início</a></li>
          <li><a href="#about">Sobre</a></li>
          <li><a href="#projects">Projetos</a></li>
          <li><a href="#contact">Contato</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
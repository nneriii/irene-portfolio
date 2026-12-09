
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const navItems = [
  { label: "The Analyst", id: "about", number: "01" },
  { label: "My Expertise", id: "skills", number: "02" },
  { label: "Data Lab", id: "projects", number: "03" },
  { label: "Other Projects", id: "other-projects", number: "04"},
  { label: "My Journey", id: "experience", number: "05" },
  { label: "Achievements", id: "achievements", number: "06" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <button
        className="navbar-logo"
        onClick={() => handleNavigation("home")}
        aria-label="Go to homepage"
      >
        IF<span>.</span>
      </button>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav
        id="main-navigation"
        className={`navbar-menu ${menuOpen ? "active" : ""}`}
      >
        <div className="nav-heading">
          <span>EXPLORE MY PORTFOLIO</span>
          <span>2026 — 2027</span>
        </div>

        {navItems.map((item) => (
          <button
            key={item.id}
            className="nav-item"
            onClick={() => handleNavigation(item.id)}
          >
            <span className="nav-number">{item.number}</span>
            <span className="nav-label">{item.label}</span>
            <ArrowUpRight size={17} className="nav-arrow" />
          </button>
        ))}

        <button
          className="nav-contact"
          onClick={() => handleNavigation("contact")}
        >
          <span>Let's connect</span>
          <ArrowUpRight size={20} />
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
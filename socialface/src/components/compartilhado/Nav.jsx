import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Início" },
  { to: "/vendas", label: "Loja" },
  { to: "/conversa", label: "Mensagens" },
  { to: "/feed", label: "Fórum" },
  { to: "/perfil", label: "Perfil"},
];

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`container-fluid px-3 px-md-5 my-3 ${
        open ? "rounded-0" : "rounded-4"
      }`}
    >
      <nav
        className={`navbar navbar-expand-md bg-white shadow px-4 py-2 ${
          open ? "rounded-0" : "rounded-pill"
        }`}
      >
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img
            src="/socialface-logo.svg"
            alt="Logo"
            width="180"
            height="120"
            className="rounded-circle"
          />
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto gap-2 fs-5 mt-3 mt-md-0 pb-2 pb-md-0">
            {links.map(({ to, label }) => (
              <li className="nav-item" key={to}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `nav-link px-3 rounded-pill fw-semibold ${
                      isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
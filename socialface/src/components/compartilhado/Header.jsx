import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  return (
    <header
      className={`border border-secondary-subtle shadow-sm bg-dark text-white overflow-hidden ${
        aberto
          ? "rounded-0 m-0"
          : "rounded-4 rounded-sm-pill m-2 m-sm-3"
      }`}
    >
      <nav className="px-3 px-sm-4 py-2 py-sm-3">
        <div className="d-flex align-items-center justify-content-between">
          <Link
            to="/"
            onClick={fechar}
            className="text-decoration-none text-white fs-5 fw-bold d-flex align-items-center gap-2 m-0"
          >
            <i className="bi bi-chat-square-heart-fill text-info fs-4"></i>
            <span>SocialFace</span>
          </Link>

          <button
            type="button"
            onClick={() => setAberto(!aberto)}
            className="btn btn-link text-white text-decoration-none d-md-none p-1"
            aria-label="Alternar navegação"
            aria-expanded={aberto}
          >
            <i className={`bi ${aberto ? "bi-x-lg" : "bi-list"} fs-3`}></i>
          </button>

          <div className="d-none d-md-flex align-items-center gap-2 fs-6">
            <NavLink
              to="/"
              onClick={fechar}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-pill text-nowrap ${
                  isActive ? "active bg-primary text-white fw-semibold" : "text-light"
                }`
              }
            >
              <i className="bi bi-house-door me-2"></i>
              Início
            </NavLink>

            <NavLink
              to="/loja"
              onClick={fechar}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-pill text-nowrap ${
                  isActive ? "active bg-primary text-white fw-semibold" : "text-light"
                }`
              }
            >
              <i className="bi bi-bag me-2"></i>
              Loja
            </NavLink>

            <NavLink
              to="/mensagens/1"
              onClick={fechar}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-pill text-nowrap ${
                  isActive ? "active bg-primary text-white fw-semibold" : "text-light"
                }`
              }
            >
              <i className="bi bi-chat-dots me-2"></i>
              Mensagens
            </NavLink>

            <NavLink
              to="/forum"
              onClick={fechar}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-pill text-nowrap ${
                  isActive ? "active bg-primary text-white fw-semibold" : "text-light"
                }`
              }
            >
              <i className="bi bi-people me-2"></i>
              Fórum
            </NavLink>
          </div>
        </div>

        {aberto && (
          <div className="d-flex d-dm-none flex-column border-top border-secondary mt-2 pt-2 gap-1 fs-6">
            <NavLink
              to="/"
              onClick={fechar}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-pill ${
                  isActive ? "active bg-primary text-white fw-semibold" : "text-light"
                }`
              }
            >
              <i className="bi bi-house-door me-2"></i>
              Início
            </NavLink>

            <NavLink
              to="/loja"
              onClick={fechar}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-pill ${
                  isActive ? "active bg-primary text-white fw-semibold" : "text-light"
                }`
              }
            >
              <i className="bi bi-bag me-2"></i>
              Loja
            </NavLink>

            <NavLink
              to="/mensagens/1"
              onClick={fechar}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-pill ${
                  isActive ? "active bg-primary text-white fw-semibold" : "text-light"
                }`
              }
            >
              <i className="bi bi-chat-dots me-2"></i>
              Mensagens
            </NavLink>

            <NavLink
              to="/forum"
              onClick={fechar}
              className={({ isActive }) =>
                `nav-link px-3 py-2 rounded-pill ${
                  isActive ? "active bg-primary text-white fw-semibold" : "text-light"
                }`
              }
            >
              <i className="bi bi-people me-2"></i>
              Fórum
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
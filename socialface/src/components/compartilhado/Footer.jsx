import { Link } from "react-router-dom";

const team = [
    { name: "Tomás Carvalho", email: "tomasafonsoferreiracarvalho@gmail.com" },
    { name: "Tomás Silva", email: "tomassilva3107@gmail.com" },
];

function Footer() {
    return (
        <footer className="container-fluid my-3">
            <div className="bg-dark text-light shadow rounded-5 px-4 px-md-5 py-4">
                <div className="row gy-4">
                    {/* Marca */}
                    <div className="col-12 col-md-4">
                        <div className="d-flex align-items-center gap-2 mb-2">
                            <img
                                src="/logo192.png"
                                alt="Logo"
                                width="40"
                                height="40"
                                className="rounded-circle"
                            />
                            <span className="fs-5 fw-semibold">O Nosso Projeto</span>
                        </div>
                        <p className="small text-secondary mb-0">
                            Uma breve descrição do projeto vai aqui.
                        </p>
                    </div>

                    {/* Links */}
                    {/* Navegação */}
                    <div className="col-6 col-md-2">
                        <h6 className="text-uppercase text-secondary mb-3">Navegação</h6>
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
                            <li><Link to="/" className="text-light text-decoration-none">Início</Link></li>
                            <li><Link to="/vendas" className="text-light text-decoration-none">Loja</Link></li>
                            <li><Link to="/feed" className="text-light text-decoration-none">Fórum</Link></li>
                            <li><Link to="/conversa" className="text-light text-decoration-none">FaceMessage</Link></li>
                            <li><Link to="/sobre" className="text-light text-decoration-none">Sobre</Link></li>
                            <li><Link to="/perfil" className="text-light text-decoration-none">Perfil</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="col-6 col-md-3">
                        <h6 className="text-uppercase text-secondary mb-3">Legal</h6>
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
                            <li><Link to="/termos-e-condicoes" className="text-light text-decoration-none">Termos e Condições</Link></li>
                            <li><Link to="/direitos" className="text-light text-decoration-none">Direitos de Autor</Link></li>
                            <li><Link to="/privacidade" className="text-light text-decoration-none">Política de Privacidade</Link></li>
                            <li><Link to="/cookies" className="text-light text-decoration-none">Cookies</Link></li>
                        </ul>
                    </div>

                    {/* Contactos */}
                    <div className="col-6 col-md-5">
                        <h6 className="text-uppercase text-secondary mb-3">Contactos</h6>
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                            {team.map(({ name, email }) => (
                                <li key={email}>
                                    <i className="bi bi-person-fill me-2"></i>
                                    {name}
                                    <br />
                                    <a
                                        href={`mailto:${email}`}
                                        className="small text-info text-decoration-none"
                                    >
                                        <i className="bi bi-envelope-fill me-2"></i>
                                        {email}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <hr className="border-secondary my-4" />

                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small text-secondary">
                    <span>© {new Date().getFullYear()} O Nosso Projeto. Todos os direitos reservados.</span>
                    <span>
                        Feito com <i className="bi bi-heart-fill text-danger"></i> em Portugal{" "}
                        <span className="fi fi-pt ms-1"></span>
                    </span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
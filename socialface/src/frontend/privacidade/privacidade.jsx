import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Paleta: azul-marinho do rodapé + ciano dos links de email
const NAVY = "#0b1b3a";
const NAVY_CLARO = "#143a7a";
const CIANO = "#0dcaf0";
const CIANO_SUAVE = "#e3f8fc";
const CIANO_ESCURO = "#0a7a91";

const LOGO = `${process.env.PUBLIC_URL}/socialface-logo.svg`;
const ULTIMA_ATUALIZACAO = "12 de dezembro de 2026";

const CONTACTOS = [
    { nome: "Tomás Carvalho", email: "tomasafonsoferreiracarvalho@gmail.com" },
    { nome: "Tomás Silva", email: "tomassilva3107@gmail.com" },
];

const RESUMO = [
    {
        icon: "bi-slash-circle-fill",
        titulo: "Não vendemos os teus dados",
        texto: "Nunca os damos a anunciantes nem a empresas de marketing.",
    },
    {
        icon: "bi-sliders",
        titulo: "Tu estás no controlo",
        texto: "Podes ver, corrigir ou apagar os teus dados quando quiseres.",
    },
    {
        icon: "bi-archive-fill",
        titulo: "Guardamos o mínimo",
        texto: "Só recolhemos o que a plataforma precisa para funcionar.",
    },
];

const DADOS = [
    ["Nome e email", "Criar e identificar a tua conta", "Quando te registas"],
    ["Palavra-passe", "Entrar na conta (guardada de forma cifrada)", "Quando te registas"],
    ["Foto de perfil e biografia", "Mostrar o teu perfil aos outros", "Quando os adicionas"],
    ["Publicações, comentários e mensagens", "Fazer funcionar o feed, o Fórum e o FaceMessage", "Quando os escreves"],
    ["Encomendas", "Processar as compras da Loja", "Quando compras"],
    ["Dados técnicos (IP, navegador)", "Segurança e deteção de erros", "Automaticamente"],
];

const DIREITOS = [
    { icon: "bi-eye-fill", titulo: "Acesso", texto: "Saber que dados temos sobre ti." },
    { icon: "bi-pencil-fill", titulo: "Retificação", texto: "Corrigir dados errados." },
    { icon: "bi-trash3-fill", titulo: "Apagamento", texto: "Pedir que apaguemos os teus dados." },
    { icon: "bi-box-arrow-up-right", titulo: "Portabilidade", texto: "Receber uma cópia dos teus dados." },
    { icon: "bi-hand-index-thumb-fill", titulo: "Oposição", texto: "Opores-te a certos tratamentos." },
    { icon: "bi-toggle-off", titulo: "Retirar consentimento", texto: "Mudar de ideias a qualquer momento." },
];

const SECCOES = [
    {
        id: "quem-somos",
        titulo: "Quem é responsável pelos teus dados",
        icon: "bi-person-badge-fill",
        conteudo: (
            <>
                <p>
                    A socialface é um projeto académico desenvolvido por Tomás Carvalho e
                    Tomás Silva, que são os responsáveis pelo tratamento dos teus dados
                    pessoais.
                </p>
                <p className="mb-0">
                    Seguimos o Regulamento Geral sobre a Proteção de Dados (RGPD) e a lei
                    portuguesa de proteção de dados.
                </p>
            </>
        ),
    },
    {
        id: "dados",
        titulo: "Que dados recolhemos",
        icon: "bi-database-fill",
        conteudo: (
            <>
                <p>Esta tabela mostra o que guardamos e para quê:</p>
                <div className="table-responsive">
                    <table className="table align-middle mb-0">
                        <thead>
                            <tr>
                                <th scope="col">Dado</th>
                                <th scope="col">Para quê</th>
                                <th scope="col">Quando</th>
                            </tr>
                        </thead>
                        <tbody>
                            {DADOS.map(([dado, para, quando]) => (
                                <tr key={dado}>
                                    <th scope="row" className="fw-semibold">{dado}</th>
                                    <td>{para}</td>
                                    <td className="text-muted">{quando}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </>
        ),
    },
    {
        id: "porque",
        titulo: "Porque podemos usar os teus dados",
        icon: "bi-journal-check",
        conteudo: (
            <>
                <p>Só tratamos dados quando existe uma razão válida:</p>
                <ul className="mb-0">
                    <li>
                        <strong>Para cumprir o serviço:</strong> sem o teu email e perfil, a
                        conta não funciona.
                    </li>
                    <li>
                        <strong>Com o teu consentimento:</strong> por exemplo, para cookies
                        não essenciais.
                    </li>
                    <li>
                        <strong>Por interesse legítimo:</strong> manter a plataforma segura
                        e prevenir abusos.
                    </li>
                    <li>
                        <strong>Por obrigação legal:</strong> quando a lei nos obriga, por
                        exemplo em encomendas.
                    </li>
                </ul>
            </>
        ),
    },
    {
        id: "partilha",
        titulo: "Com quem partilhamos",
        icon: "bi-people-fill",
        conteudo: (
            <>
                <p>
                    Não vendemos nem alugamos os teus dados. Só os partilhamos com:
                </p>
                <ul>
                    <li>outros utilizadores, dentro do que escolhes tornar visível;</li>
                    <li>serviços técnicos de que precisamos (alojamento e pagamentos);</li>
                    <li>autoridades, quando a lei o exigir.</li>
                </ul>
                <p className="mb-0">
                    Qualquer serviço externo só recebe os dados estritamente necessários.
                </p>
            </>
        ),
    },
    {
        id: "conservacao",
        titulo: "Quanto tempo guardamos",
        icon: "bi-hourglass-split",
        conteudo: (
            <>
                <p>
                    Guardamos os dados da conta enquanto a mantiveres ativa. Se a apagares,
                    removemos os teus dados pessoais, exceto os que a lei nos obrigue a
                    conservar (por exemplo, faturas).
                </p>
                <p className="mb-0">
                    Mensagens privadas apagadas por ti deixam de ser visíveis para ti de
                    imediato.
                </p>
            </>
        ),
    },
    {
        id: "direitos",
        titulo: "Os teus direitos",
        icon: "bi-shield-fill-check",
        conteudo: (
            <>
                <p>Como utilizador, tens estes direitos:</p>
                <div className="row g-3 mb-3">
                    {DIREITOS.map((d) => (
                        <div className="col-sm-6 col-xl-4" key={d.titulo}>
                            <div
                                className="rounded-4 p-3 h-100"
                                style={{ background: CIANO_SUAVE }}
                            >
                                <i
                                    className={`bi ${d.icon} fs-5`}
                                    style={{ color: CIANO_ESCURO }}
                                    aria-hidden="true"
                                />
                                <p className="fw-bold mb-1 mt-2">{d.titulo}</p>
                                <p className="small mb-0">{d.texto}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <p className="mb-0">
                    Para exerceres qualquer um, envia-nos um email (veja os contactos
                    abaixo). Respondemos no prazo máximo de um mês.
                </p>
            </>
        ),
    },
    {
        id: "seguranca",
        titulo: "Como protegemos os teus dados",
        icon: "bi-lock-fill",
        conteudo: (
            <>
                <p>
                    As palavras-passe são guardadas de forma cifrada e o acesso aos dados
                    está limitado à equipa. A ligação ao site é protegida.
                </p>
                <p className="mb-0">
                    Nenhum sistema é totalmente seguro. Se houver uma violação que te
                    afete, avisamos-te e informamos a autoridade competente, como a lei
                    exige.
                </p>
            </>
        ),
    },
    {
        id: "cookies",
        titulo: "Cookies",
        icon: "bi-cookie",
        conteudo: (
            <p className="mb-0">
                Usamos cookies para manter a tua sessão iniciada e lembrar preferências.
                Os detalhes e as opções estão na página de{" "}
                <Link to="/cookies">Cookies</Link>.
            </p>
        ),
    },
    {
        id: "menores",
        titulo: "Menores de idade",
        icon: "bi-emoji-smile-fill",
        conteudo: (
            <p className="mb-0">
                A socialface é para pessoas com 13 anos ou mais. Se descobrirmos que uma
                conta pertence a alguém mais novo, eliminamo-la e apagamos os dados
                associados.
            </p>
        ),
    },
    {
        id: "alteracoes",
        titulo: "Alterações a esta política",
        icon: "bi-arrow-repeat",
        conteudo: (
            <p className="mb-0">
                Podemos atualizar esta política. Se a mudança for importante, avisamos
                na plataforma. A data da última atualização está sempre no topo desta
                página.
            </p>
        ),
    },
    {
        id: "contactos",
        titulo: "Contactos e reclamações",
        icon: "bi-envelope-fill",
        conteudo: (
            <>
                <p>Para questões sobre os teus dados, fala connosco:</p>
                <ul className="list-unstyled">
                    {CONTACTOS.map((c) => (
                        <li key={c.email} className="mb-2">
                            <i className="bi bi-person-fill me-2" aria-hidden="true" />
                            {c.nome}
                            <br />
                            <i
                                className="bi bi-envelope-fill me-2"
                                style={{ color: CIANO_ESCURO }}
                                aria-hidden="true"
                            />
                            <a href={`mailto:${c.email}`}>{c.email}</a>
                        </li>
                    ))}
                </ul>
                <p className="mb-0">
                    Se achares que não tratámos bem os teus dados, podes apresentar uma
                    reclamação à Comissão Nacional de Proteção de Dados (CNPD), em{" "}
                    <a href="https://www.cnpd.pt" target="_blank" rel="noreferrer">
                        cnpd.pt
                    </a>
                    .
                </p>
            </>
        ),
    },
];

function Privacidade() {
    const [ativa, setAtiva] = useState(SECCOES[0].id);

    // Destaca no índice a secção que está a ser lida
    useEffect(() => {
        const atualizar = () => {
            const linha = window.innerHeight * 0.3;
            let atual = SECCOES[0].id;
            SECCOES.forEach((s) => {
                const el = document.getElementById(s.id);
                if (el && el.getBoundingClientRect().top <= linha) atual = s.id;
            });
            setAtiva(atual);
        };

        atualizar();
        window.addEventListener("scroll", atualizar, { capture: true, passive: true });
        window.addEventListener("resize", atualizar);
        return () => {
            window.removeEventListener("scroll", atualizar, { capture: true });
            window.removeEventListener("resize", atualizar);
        };
    }, []);

    return (
        <>
            <title>Privacidade | SocialFace</title>
            <meta name="description" content="Politica de privacidade" />
            <main className="container py-5" style={{ scrollBehavior: "smooth" }}>
                {/* Cabeçalho */}
                <header
                    className="rounded-5 text-white p-4 p-md-5 mb-4 position-relative overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_CLARO} 100%)` }}
                >
                    <i
                        className="bi bi-shield-lock-fill position-absolute"
                        aria-hidden="true"
                        style={{
                            right: "-1rem",
                            bottom: "-3rem",
                            fontSize: "14rem",
                            lineHeight: 1,
                            color: CIANO,
                            opacity: 0.12,
                        }}
                    />
                    <div className="position-relative" style={{ maxWidth: "38rem" }}>
                        {/* A logo é azul, por isso vai num fundo branco */}
                        <span className="d-inline-flex bg-white rounded-pill px-3 py-2 mb-4 shadow-sm">
                            <img src={LOGO} alt="socialface" height="34" />
                        </span>
                        <h1 className="display-5 fw-bold mb-3">Política de Privacidade</h1>
                        <p className="fs-5 mb-3">
                            Que dados guardamos, porquê e o que podes fazer com eles. Sem
                            linguagem complicada.
                        </p>
                        <span
                            className="badge rounded-pill fw-normal px-3 py-2"
                            style={{ background: CIANO, color: NAVY }}
                        >
                            <i className="bi bi-calendar-check me-2" aria-hidden="true" />
                            Atualizada a {ULTIMA_ATUALIZACAO}
                        </span>
                    </div>
                </header>

                {/* Resumo rápido */}
                <section className="row g-3 mb-5" aria-label="Resumo">
                    {RESUMO.map((r) => (
                        <div className="col-md-4" key={r.titulo}>
                            <div className="bg-white rounded-4 shadow-sm p-4 h-100">
                                <span
                                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                                    style={{ width: 48, height: 48, background: CIANO_SUAVE, color: CIANO_ESCURO }}
                                >
                                    <i className={`bi ${r.icon} fs-5`} aria-hidden="true" />
                                </span>
                                <h2 className="h6 fw-bold mb-1">{r.titulo}</h2>
                                <p className="text-muted mb-0">{r.texto}</p>
                            </div>
                        </div>
                    ))}
                </section>

                <div className="row g-4">
                    {/* Índice lateral */}
                    <aside className="col-lg-3 d-none d-lg-block">
                        <nav
                            className="bg-white rounded-4 shadow-sm p-3 position-sticky"
                            style={{ top: "1.5rem" }}
                            aria-label="Índice da página"
                        >
                            <p className="fw-bold mb-2 px-2">Nesta página</p>
                            <ul className="nav flex-column gap-1">
                                {SECCOES.map((s) => {
                                    const ativo = ativa === s.id;
                                    return (
                                        <li className="nav-item" key={s.id}>
                                            <a
                                                href={`#${s.id}`}
                                                className={`nav-link rounded-pill py-1 px-3 ${ativo ? "text-white" : "text-body"}`}
                                                style={ativo ? { background: NAVY } : undefined}
                                                aria-current={ativo ? "location" : undefined}
                                            >
                                                {s.titulo}
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </aside>

                    {/* Conteúdo */}
                    <div className="col-lg-9">
                        {/* Índice em linha (telemóvel) */}
                        <nav
                            className="d-lg-none d-flex gap-2 overflow-auto pb-3 mb-2"
                            aria-label="Índice da página"
                        >
                            {SECCOES.map((s) => (
                                <a
                                    key={s.id}
                                    href={`#${s.id}`}
                                    className="btn btn-sm btn-light rounded-pill shadow-sm text-nowrap"
                                >
                                    {s.titulo}
                                </a>
                            ))}
                        </nav>

                        <div className="d-flex flex-column gap-4">
                            {SECCOES.map((s, i) => (
                                <section
                                    key={s.id}
                                    id={s.id}
                                    className="bg-white rounded-4 shadow-sm p-4 p-md-5"
                                    style={{ scrollMarginTop: "1.5rem" }}
                                >
                                    <div className="d-flex align-items-center gap-3 mb-3">
                                        <span
                                            className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                            style={{ width: 44, height: 44, background: NAVY, color: CIANO }}
                                        >
                                            <i className={`bi ${s.icon}`} aria-hidden="true" />
                                        </span>
                                        <h2 className="h4 fw-bold mb-0">
                                            {i + 1}. {s.titulo}
                                        </h2>
                                    </div>
                                    {s.conteudo}
                                </section>
                            ))}
                        </div>

                        {/* Fecho */}
                        <div
                            className="rounded-4 p-4 mt-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
                            style={{ background: CIANO_SUAVE }}
                        >
                            <p className="mb-0 fw-semibold">
                                Queres pedir acesso ou apagar os teus dados?
                            </p>
                            <a
                                href={`mailto:${CONTACTOS[0].email}`}
                                className="btn rounded-pill px-4 text-white"
                                style={{ background: NAVY }}
                            >
                                Fala connosco
                            </a>
                        </div>

                        <div className="text-center mt-4">
                            <button
                                type="button"
                                className="btn btn-link text-decoration-none"
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            >
                                <i className="bi bi-arrow-up-circle me-2" aria-hidden="true" />
                                Voltar ao topo
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default Privacidade;
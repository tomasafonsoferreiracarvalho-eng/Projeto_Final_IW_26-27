import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Paleta: azul-marinho do rodapé + âmbar (cookies)
const NAVY = "#0b1b3a";
const NAVY_CLARO = "#143a7a";
const AMBAR = "#ffb703";
const AMBAR_SUAVE = "#fff4d6";
const AMBAR_ESCURO = "#8a5a00";

const LOGO = `${process.env.PUBLIC_URL}/socialface-logo.svg`;
const ULTIMA_ATUALIZACAO = "12 de dezembro de 2026";
const CHAVE_PREFS = "socialface-cookies";

const CONTACTOS = [
    { nome: "Tomás Carvalho", email: "tomasafonsoferreiracarvalho@gmail.com" },
    { nome: "Tomás Silva", email: "tomassilva3107@gmail.com" },
];

const RESUMO = [
    {
        icon: "bi-cookie",
        titulo: "Usamos poucos cookies",
        texto: "Só os que fazem a plataforma funcionar e lembram as tuas escolhas.",
    },
    {
        icon: "bi-toggle2-on",
        titulo: "Tu escolhes",
        texto: "Os cookies não essenciais só ficam ativos se os aceitares.",
    },
    {
        icon: "bi-trash3-fill",
        titulo: "Podes apagá-los",
        texto: "A qualquer momento, nas definições do teu navegador.",
    },
];

const TIPOS = [
    {
        icon: "bi-key-fill",
        titulo: "Essenciais",
        texto:
            "Mantêm a tua sessão iniciada e protegem a conta. Sem eles, a plataforma não funciona, por isso estão sempre ativos.",
    },
    {
        icon: "bi-palette-fill",
        titulo: "Preferências",
        texto:
            "Lembram escolhas tuas, como o idioma ou o tema, para não teres de as repetir.",
    },
    {
        icon: "bi-bar-chart-fill",
        titulo: "Estatísticas",
        texto:
            "Ajudam-nos a perceber que páginas são mais usadas, para melhorarmos o projeto. Os dados são anónimos.",
    },
];

// ATENÇÃO: ajustem esta lista aos cookies que o vosso projeto realmente usa
const COOKIES = [
    ["sessao", "Essencial", "Manter a sessão iniciada", "Até fechares o navegador"],
    ["token", "Essencial", "Confirmar que és tu a fazer os pedidos", "7 dias"],
    ["preferencias", "Preferências", "Guardar o tema e outras escolhas", "1 ano"],
    ["estatisticas", "Estatísticas", "Contar visitas de forma anónima", "6 meses"],
];

const NAVEGADORES = [
    { nome: "Google Chrome", url: "https://support.google.com/chrome/answer/95647" },
    { nome: "Mozilla Firefox", url: "https://support.mozilla.org/kb/enhanced-tracking-protection-firefox-desktop" },
    { nome: "Microsoft Edge", url: "https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" },
    { nome: "Safari", url: "https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" },
];

// Painel de preferências: guarda a escolha no próprio navegador
function PainelPreferencias() {
    const [prefs, setPrefs] = useState({ preferencias: false, estatisticas: false });
    const [guardado, setGuardado] = useState(false);

    useEffect(() => {
        try {
            const guardadas = localStorage.getItem(CHAVE_PREFS);
            if (guardadas) setPrefs(JSON.parse(guardadas));
        } catch (e) {
            // sem acesso ao armazenamento: fica com os valores por defeito
        }
    }, []);

    const alterar = (chave) => {
        setGuardado(false);
        setPrefs((p) => ({ ...p, [chave]: !p[chave] }));
    };

    const guardar = (novas) => {
        setPrefs(novas);
        try {
            localStorage.setItem(CHAVE_PREFS, JSON.stringify(novas));
        } catch (e) {
            // ignora erros de armazenamento
        }
        setGuardado(true);
    };

    const linhas = [
        { chave: "essenciais", titulo: "Essenciais", texto: "Sempre ativos", fixo: true },
        { chave: "preferencias", titulo: "Preferências", texto: "Lembrar tema e outras escolhas" },
        { chave: "estatisticas", titulo: "Estatísticas", texto: "Contar visitas de forma anónima" },
    ];

    return (
        <>
            <ul className="list-group list-group-flush mb-3">
                {linhas.map((l) => (
                    <li
                        key={l.chave}
                        className="list-group-item px-0 d-flex align-items-center justify-content-between gap-3"
                    >
                        <label htmlFor={`ck-${l.chave}`} className="flex-grow-1" style={{ cursor: l.fixo ? "default" : "pointer" }}>
                            <span className="fw-semibold d-block">{l.titulo}</span>
                            <span className="text-muted small">{l.texto}</span>
                        </label>
                        <div className="form-switch m-0">
                            <input
                                id={`ck-${l.chave}`}
                                className="form-check-input"
                                type="checkbox"
                                role="switch"
                                style={{ width: "2.8em", height: "1.5em", cursor: l.fixo ? "not-allowed" : "pointer" }}
                                checked={l.fixo ? true : prefs[l.chave]}
                                disabled={l.fixo}
                                onChange={() => alterar(l.chave)}
                            />
                        </div>
                    </li>
                ))}
            </ul>

            <div className="d-flex flex-wrap align-items-center gap-2">
                <button
                    type="button"
                    className="btn rounded-pill px-4 text-white"
                    style={{ background: NAVY }}
                    onClick={() => guardar(prefs)}
                >
                    Guardar escolhas
                </button>
                <button
                    type="button"
                    className="btn btn-outline-secondary rounded-pill px-4"
                    onClick={() => guardar({ preferencias: true, estatisticas: true })}
                >
                    Aceitar todos
                </button>
                <button
                    type="button"
                    className="btn btn-link text-decoration-none"
                    onClick={() => guardar({ preferencias: false, estatisticas: false })}
                >
                    Só os essenciais
                </button>
                {guardado && (
                    <span className="small fw-semibold ms-1" role="status" style={{ color: AMBAR_ESCURO }}>
                        <i className="bi bi-check-circle-fill me-1" aria-hidden="true" />
                        Escolhas guardadas
                    </span>
                )}
            </div>
        </>
    );
}

const SECCOES = [
    {
        id: "o-que-sao",
        titulo: "O que são cookies",
        icon: "bi-question-circle-fill",
        conteudo: (
            <>
                <p>
                    Cookies são pequenos ficheiros de texto que um site guarda no teu
                    computador ou telemóvel. Servem para o site se lembrar de ti entre
                    visitas, por exemplo para não teres de iniciar sessão a cada página.
                </p>
                <p className="mb-0">
                    Não são programas e não conseguem aceder a outros ficheiros do teu
                    dispositivo.
                </p>
            </>
        ),
    },
    {
        id: "tipos",
        titulo: "Que tipos usamos",
        icon: "bi-grid-fill",
        conteudo: (
            <div className="row g-3">
                {TIPOS.map((t) => (
                    <div className="col-md-4" key={t.titulo}>
                        <div className="rounded-4 p-3 h-100" style={{ background: AMBAR_SUAVE }}>
                            <i className={`bi ${t.icon} fs-5`} style={{ color: AMBAR_ESCURO }} aria-hidden="true" />
                            <p className="fw-bold mb-1 mt-2">{t.titulo}</p>
                            <p className="small mb-0">{t.texto}</p>
                        </div>
                    </div>
                ))}
            </div>
        ),
    },
    {
        id: "lista",
        titulo: "Lista de cookies",
        icon: "bi-list-ul",
        conteudo: (
            <>
                <p>Estes são os cookies que a socialface pode guardar:</p>
                <div className="table-responsive">
                    <table className="table align-middle mb-0">
                        <thead>
                            <tr>
                                <th scope="col">Nome</th>
                                <th scope="col">Tipo</th>
                                <th scope="col">Para quê</th>
                                <th scope="col">Duração</th>
                            </tr>
                        </thead>
                        <tbody>
                            {COOKIES.map(([nome, tipo, para, duracao]) => (
                                <tr key={nome}>
                                    <th scope="row">
                                        <code>{nome}</code>
                                    </th>
                                    <td>{tipo}</td>
                                    <td>{para}</td>
                                    <td className="text-muted">{duracao}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </>
        ),
    },
    {
        id: "preferencias",
        titulo: "As tuas preferências",
        icon: "bi-sliders",
        conteudo: (
            <>
                <p>
                    Escolhe que cookies não essenciais aceitas. Podes mudar de ideias
                    sempre que quiseres, voltando a esta página.
                </p>
                <PainelPreferencias />
            </>
        ),
    },
    {
        id: "apagar",
        titulo: "Como apagar cookies",
        icon: "bi-trash3-fill",
        conteudo: (
            <>
                <p>
                    Também podes ver, bloquear ou apagar cookies nas definições do teu
                    navegador. Se bloqueares os essenciais, partes da plataforma deixam de
                    funcionar, como iniciar sessão.
                </p>
                <div className="d-flex flex-wrap gap-2">
                    {NAVEGADORES.map((n) => (
                        <a
                            key={n.nome}
                            href={n.url}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-light border rounded-pill px-3"
                        >
                            {n.nome}
                            <i className="bi bi-box-arrow-up-right ms-2 small" aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </>
        ),
    },
    {
        id: "terceiros",
        titulo: "Cookies de terceiros",
        icon: "bi-globe2",
        conteudo: (
            <p className="mb-0">
                Não usamos cookies de publicidade nem partilhamos dados de navegação com
                anunciantes. Se algum dia incluirmos conteúdo de outros serviços (por
                exemplo, vídeos incorporados), esses serviços podem guardar os seus
                próprios cookies e vamos avisar-te antes.
            </p>
        ),
    },
    {
        id: "alteracoes",
        titulo: "Alterações a esta página",
        icon: "bi-arrow-repeat",
        conteudo: (
            <p className="mb-0">
                Se mudarmos os cookies que usamos, atualizamos esta página e a data no
                topo. Os dados pessoais que possam estar ligados aos cookies estão
                explicados na{" "}
                <Link to="/politica-de-privacidade">Política de Privacidade</Link>.
            </p>
        ),
    },
    {
        id: "contactos",
        titulo: "Contactos",
        icon: "bi-envelope-fill",
        conteudo: (
            <>
                <p>Tens dúvidas sobre cookies? Fala connosco:</p>
                <ul className="list-unstyled mb-0">
                    {CONTACTOS.map((c) => (
                        <li key={c.email} className="mb-2">
                            <i className="bi bi-person-fill me-2" aria-hidden="true" />
                            {c.nome}
                            <br />
                            <i className="bi bi-envelope-fill me-2" style={{ color: AMBAR_ESCURO }} aria-hidden="true" />
                            <a href={`mailto:${c.email}`}>{c.email}</a>
                        </li>
                    ))}
                </ul>
            </>
        ),
    },
];

function Cookies() {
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
            <title>Cookies | SocialFace</title>
            <meta name="description" content="Cookies do SocialFace" />
            <main className="container py-5" style={{ scrollBehavior: "smooth" }}>
                {/* Cabeçalho */}
                <header
                    className="rounded-5 text-white p-4 p-md-5 mb-4 position-relative overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_CLARO} 100%)` }}
                >
                    <i
                        className="bi bi-cookie position-absolute"
                        aria-hidden="true"
                        style={{
                            right: "-1rem",
                            bottom: "-3rem",
                            fontSize: "14rem",
                            lineHeight: 1,
                            color: AMBAR,
                            opacity: 0.15,
                        }}
                    />
                    <div className="position-relative" style={{ maxWidth: "38rem" }}>
                        <span className="d-inline-flex bg-white rounded-pill px-3 py-2 mb-4 shadow-sm">
                            <img src={LOGO} alt="socialface" height="34" />
                        </span>
                        <h1 className="display-5 fw-bold mb-3">Cookies</h1>
                        <p className="fs-5 mb-3">
                            O que são, quais usamos e como escolhes o que aceitar.
                        </p>
                        <span
                            className="badge rounded-pill fw-normal px-3 py-2"
                            style={{ background: AMBAR, color: NAVY }}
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
                                    style={{ width: 48, height: 48, background: AMBAR_SUAVE, color: AMBAR_ESCURO }}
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
                                            style={{ width: 44, height: 44, background: NAVY, color: AMBAR }}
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
}
export default Cookies;
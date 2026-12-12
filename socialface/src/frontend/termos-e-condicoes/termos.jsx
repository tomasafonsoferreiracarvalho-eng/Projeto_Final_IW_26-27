import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ULTIMA_ATUALIZACAO = "12 de dezembro de 2026";

const CONTACTOS = [
    { nome: "Tomás Carvalho", email: "tomasafonsoferreiracarvalho@gmail.com" },
    { nome: "Tomás Silva", email: "tomassilva3107@gmail.com" },
];

// Resumo rápido, para quem não vai ler tudo
const RESUMO = [
    {
        icon: "bi-person-check-fill",
        titulo: "Tens de ter 13 anos ou mais",
        texto: "E a conta é pessoal: não a partilhes com ninguém.",
    },
    {
        icon: "bi-heart-fill",
        titulo: "Respeita as outras pessoas",
        texto: "Sem assédio, ódio, spam ou perfis falsos.",
    },
    {
        icon: "bi-image-fill",
        titulo: "O que publicas é teu",
        texto: "Mas és responsável por aquilo que partilhas.",
    },
];

const SECCOES = [
    {
        id: "aceitacao",
        titulo: "Aceitação dos termos",
        icon: "bi-check2-circle",
        conteudo: (
            <>
                <p>
                    Ao criares uma conta ou usares a socialface, aceitas estes Termos e
                    Condições. Se não concordas com algum ponto, não deves usar a
                    plataforma.
                </p>
                <p className="mb-0">
                    A socialface é um projeto académico desenvolvido por dois estudantes e
                    pode mudar com o tempo.
                </p>
            </>
        ),
    },
    {
        id: "conta",
        titulo: "A tua conta",
        icon: "bi-person-circle",
        conteudo: (
            <>
                <p>Para usares a plataforma, comprometes-te a:</p>
                <ul>
                    <li>ter pelo menos 13 anos;</li>
                    <li>dar informações verdadeiras ao registares-te;</li>
                    <li>guardar a tua palavra-passe e não a partilhar;</li>
                    <li>avisar-nos se achas que alguém entrou na tua conta.</li>
                </ul>
                <p className="mb-0">
                    És responsável por tudo o que acontece na tua conta.
                </p>
            </>
        ),
    },
    {
        id: "conduta",
        titulo: "Regras de conduta",
        icon: "bi-shield-check",
        conteudo: (
            <>
                <p>Na socialface não é permitido:</p>
                <ul>
                    <li>insultar, ameaçar ou assediar outros utilizadores;</li>
                    <li>publicar conteúdo violento, discriminatório ou ilegal;</li>
                    <li>fazer-se passar por outra pessoa;</li>
                    <li>enviar spam ou publicidade não autorizada;</li>
                    <li>tentar aceder a contas ou sistemas sem permissão.</li>
                </ul>
                <p className="mb-0">
                    Podes denunciar qualquer conteúdo que viole estas regras.
                </p>
            </>
        ),
    },
    {
        id: "conteudo",
        titulo: "Conteúdo e direitos de autor",
        icon: "bi-images",
        conteudo: (
            <>
                <p>
                    O conteúdo que publicas continua a ser teu. Ao publicá-lo, permites-nos
                    mostrá-lo na plataforma às pessoas com quem o partilhas.
                </p>
                <p className="mb-0">
                    Só publiques o que tens direito de publicar. Os detalhes estão na
                    página de{" "}
                    <Link to="/direitos-de-autor">Direitos de Autor</Link>.
                </p>
            </>
        ),
    },
    {
        id: "loja",
        titulo: "Loja e compras",
        icon: "bi-bag-fill",
        conteudo: (
            <>
                <p>
                    Os preços são apresentados em euros, com IVA incluído quando aplicável.
                    Ao confirmares uma compra, aceitas o preço e as condições mostradas
                    nesse momento.
                </p>
                <p className="mb-0">
                    Nos termos da lei portuguesa, podes ter direito a devolver produtos
                    comprados online no prazo de 14 dias, salvo exceções legais.
                </p>
            </>
        ),
    },
    {
        id: "comunidade",
        titulo: "Fórum e mensagens",
        icon: "bi-chat-dots-fill",
        conteudo: (
            <>
                <p>
                    O Fórum é um espaço público: tudo o que escreves lá pode ser visto por
                    outros utilizadores. Pensa antes de partilhares dados pessoais.
                </p>
                <p className="mb-0">
                    As conversas no FaceMessage são privadas, mas isso não te dá licença
                    para enviar conteúdo que quebre as regras de conduta.
                </p>
            </>
        ),
    },
    {
        id: "privacidade",
        titulo: "Privacidade",
        icon: "bi-lock-fill",
        conteudo: (
            <p className="mb-0">
                Tratamos os teus dados pessoais de acordo com o RGPD. Explicamos o que
                guardamos e porquê na{" "}
                <Link to="/politica-de-privacidade">Política de Privacidade</Link>.
            </p>
        ),
    },
    {
        id: "suspensao",
        titulo: "Suspensão e eliminação",
        icon: "bi-slash-circle",
        conteudo: (
            <>
                <p>
                    Podemos remover conteúdo, suspender ou eliminar contas que violem estes
                    termos. Sempre que possível, avisamos antes.
                </p>
                <p className="mb-0">
                    Também podes apagar a tua conta quando quiseres.
                </p>
            </>
        ),
    },
    {
        id: "responsabilidade",
        titulo: "Limitação de responsabilidade",
        icon: "bi-exclamation-triangle-fill",
        conteudo: (
            <p className="mb-0">
                Fazemos o possível para que a plataforma funcione bem, mas não garantimos
                que esteja sempre disponível ou livre de erros. Não nos responsabilizamos
                pelo conteúdo publicado por utilizadores, nem por perdas resultantes do
                uso da plataforma, na medida permitida pela lei.
            </p>
        ),
    },
    {
        id: "alteracoes",
        titulo: "Alterações a estes termos",
        icon: "bi-arrow-repeat",
        conteudo: (
            <p className="mb-0">
                Podemos atualizar estes termos. Quando houver mudanças importantes,
                avisamos na plataforma. Se continuares a usar a socialface depois disso,
                aceitas a nova versão.
            </p>
        ),
    },
    {
        id: "lei",
        titulo: "Lei aplicável",
        icon: "bi-bank",
        conteudo: (
            <p className="mb-0">
                Estes termos regem-se pela lei portuguesa. Em caso de litígio, são
                competentes os tribunais portugueses.
            </p>
        ),
    },
    {
        id: "contactos",
        titulo: "Contactos",
        icon: "bi-envelope-fill",
        conteudo: (
            <>
                <p>Tens dúvidas sobre estes termos? Fala connosco:</p>
                <ul className="list-unstyled mb-0">
                    {CONTACTOS.map((c) => (
                        <li key={c.email} className="mb-2">
                            <i className="bi bi-person-fill me-2" aria-hidden="true" />
                            {c.nome}
                            <br />
                            <i className="bi bi-envelope-fill me-2 text-primary" aria-hidden="true" />
                            <a href={`mailto:${c.email}`}>{c.email}</a>
                        </li>
                    ))}
                </ul>
            </>
        ),
    },
];

function Termos() {
    const [ativa, setAtiva] = useState(SECCOES[0].id);

    // Destaca no índice a secção que está a ser lida
    useEffect(() => {
        const atualizar = () => {
            // Linha de referência: a 30% da altura do ecrã
            const linha = window.innerHeight * 0.3;
            let atual = SECCOES[0].id;

            SECCOES.forEach((s) => {
                const el = document.getElementById(s.id);
                if (el && el.getBoundingClientRect().top <= linha) {
                    atual = s.id;
                }
            });

            setAtiva(atual);
        };

        atualizar();
        // capture: true apanha o scroll mesmo que não seja a janela a fazer scroll
        window.addEventListener("scroll", atualizar, { capture: true, passive: true });
        window.addEventListener("resize", atualizar);

        return () => {
            window.removeEventListener("scroll", atualizar, { capture: true });
            window.removeEventListener("resize", atualizar);
        };
    }, []);

    return (
        <>
            <title>Termos e Condições | SocialFace</title>
            <meta name="description" content="Termos e Condições do projeto" />
            <main className="container py-5" style={{ scrollBehavior: "smooth" }}>
                {/* Cabeçalho */}
                <header
                    className="rounded-5 text-white p-4 p-md-5 mb-4 position-relative overflow-hidden"
                    style={{
                        background: "linear-gradient(135deg, #0d6efd 0%, #0a3fa8 100%)",
                    }}
                >
                    {/* Balão de fundo, inspirado no logótipo */}
                    <i
                        className="bi bi-chat-fill position-absolute"
                        aria-hidden="true"
                        style={{
                            right: "-1.5rem",
                            bottom: "-3rem",
                            fontSize: "14rem",
                            opacity: 0.12,
                            lineHeight: 1,
                        }}
                    />
                    <div className="position-relative" style={{ maxWidth: "36rem" }}>
                        <h1 className="display-5 fw-bold mb-3">Termos e Condições</h1>
                        <p className="fs-5 mb-3">
                            As regras para todos nos darmos bem na socialface. Em linguagem
                            simples.
                        </p>
                        <span className="badge rounded-pill text-bg-light fw-normal px-3 py-2">
                            <i className="bi bi-calendar-check me-2" aria-hidden="true" />
                            Atualizado a {ULTIMA_ATUALIZACAO}
                        </span>
                    </div>
                </header>

                {/* Resumo rápido */}
                <section className="row g-3 mb-5" aria-label="Resumo">
                    {RESUMO.map((r) => (
                        <div className="col-md-4" key={r.titulo}>
                            <div className="bg-white rounded-4 shadow-sm p-4 h-100">
                                <span
                                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary-subtle text-primary mb-3"
                                    style={{ width: 48, height: 48 }}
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
                    {/* Índice lateral (ecrã grande) */}
                    <aside className="col-lg-3 d-none d-lg-block">
                        <nav
                            className="bg-white rounded-4 shadow-sm p-3 position-sticky"
                            style={{ top: "1.5rem" }}
                            aria-label="Índice da página"
                        >
                            <p className="fw-bold mb-2 px-2">Nesta página</p>
                            <ul className="nav flex-column gap-1">
                                {SECCOES.map((s) => (
                                    <li className="nav-item" key={s.id}>
                                        <a
                                            href={`#${s.id}`}
                                            className={`nav-link rounded-pill py-1 px-3 ${ativa === s.id ? "active bg-primary text-white" : "text-body"
                                                }`}
                                            aria-current={ativa === s.id ? "location" : undefined}
                                        >
                                            {s.titulo}
                                        </a>
                                    </li>
                                ))}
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
                                            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white flex-shrink-0"
                                            style={{ width: 44, height: 44 }}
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
                        <div className="rounded-4 bg-primary-subtle p-4 mt-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                            <p className="mb-0 fw-semibold">
                                Ficou alguma dúvida por esclarecer?
                            </p>
                            <a
                                href={`mailto:${CONTACTOS[0].email}`}
                                className="btn btn-primary rounded-pill px-4"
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
}
export default Termos;
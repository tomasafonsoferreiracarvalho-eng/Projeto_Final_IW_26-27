import React from "react";

// Contactos (iguais aos do rodapé)
const CONTACTOS = [
    { nome: "Tomás Carvalho", email: "tomasafonsoferreiracarvalho@gmail.com" },
    { nome: "Tomás Silva", email: "tomassilva3107@gmail.com" },
];

const ULTIMA_ATUALIZACAO = "12 de dezembro de 2026";

// Cada secção tem um id (para o índice), um título e o conteúdo
const SECCOES = [
    {
        id: "plataforma",
        titulo: "1. A nossa plataforma",
        conteudo: (
            <>
                <p>
                    O design, o código-fonte, o logótipo, o nome «socialface» e todos os
                    elementos gráficos desta plataforma foram criados pela nossa equipa e
                    estão protegidos pelo Código do Direito de Autor e dos Direitos
                    Conexos.
                </p>
                <p className="mb-0">
                    Não é permitido copiar, modificar, distribuir ou usar estes elementos
                    sem autorização prévia por escrito.
                </p>
            </>
        ),
    },
    {
        id: "conteudo",
        titulo: "2. O teu conteúdo",
        conteudo: (
            <>
                <p>
                    O que publicas continua a ser teu: textos, fotografias, vídeos e
                    mensagens. Ao publicares na plataforma, damos-nos o direito de os
                    mostrar a quem escolheres partilhar, apenas para que o serviço
                    funcione.
                </p>
                <p className="mb-0">
                    Podes apagar o teu conteúdo a qualquer momento. Depois de apagado,
                    deixa de aparecer na plataforma.
                </p>
            </>
        ),
    },
    {
        id: "terceiros",
        titulo: "3. Conteúdo de outras pessoas",
        conteudo: (
            <>
                <p>Só deves publicar conteúdo que:</p>
                <ul className="mb-0">
                    <li>criaste tu;</li>
                    <li>tens autorização para usar; ou</li>
                    <li>tem licença que permite a sua partilha.</li>
                </ul>
            </>
        ),
    },
    {
        id: "denunciar",
        titulo: "4. Como denunciar uma violação",
        conteudo: (
            <>
                <p>
                    Se achas que algo publicado aqui viola os teus direitos de autor,
                    envia-nos um email com:
                </p>
                <ol>
                    <li>a ligação para o conteúdo em causa;</li>
                    <li>a prova de que és o autor ou o titular dos direitos;</li>
                    <li>o teu nome e contacto.</li>
                </ol>
                <p className="mb-0">
                    Analisamos cada pedido e, se se confirmar a violação, o conteúdo é
                    removido e o autor da publicação é avisado.
                </p>
            </>
        ),
    },
    {
        id: "reincidencia",
        titulo: "5. Violações repetidas",
        conteudo: (
            <p className="mb-0">
                Contas que violem repetidamente direitos de autor podem ser suspensas ou
                eliminadas.
            </p>
        ),
    },
    {
        id: "contactos",
        titulo: "6. Contactos",
        conteudo: (
            <>
                <p>Para questões sobre direitos de autor, fala com a nossa equipa:</p>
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

function Direitos() {
    return (
        <>
            <title>Todos os Direitos Reservados | Socialface</title>
            <meta name="description" content="Direitos dos autores/criadores do SocialFace" />
            <main className="container py-5">
                {/* Cabeçalho da página */}
                <header className="mb-5">
                    <h1 className="fw-bold mb-2">Direitos de Autor</h1>
                    <p className="text-muted mb-0">
                        Última atualização: {ULTIMA_ATUALIZACAO}
                    </p>
                </header>

                <div className="row g-4">
                    {/* Índice (fica fixo no ecrã grande) */}
                    <aside className="col-lg-3">
                        <nav
                            className="bg-white rounded-4 shadow-sm p-3 position-sticky"
                            style={{ top: "1.5rem" }}
                            aria-label="Índice da página"
                        >
                            <p className="fw-semibold mb-2 px-2">Nesta página</p>
                            <ul className="nav flex-column">
                                {SECCOES.map((s) => (
                                    <li className="nav-item" key={s.id}>
                                        <a
                                            className="nav-link rounded-pill text-body py-1"
                                            href={`#${s.id}`}
                                        >
                                            {s.titulo.replace(/^\d+\.\s/, "")}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </aside>

                    {/* Conteúdo */}
                    <div className="col-lg-9">
                        <div className="bg-white rounded-4 shadow-sm p-4 p-md-5">
                            <p className="lead">
                                Na socialface respeitamos o trabalho de quem cria. Esta página
                                explica a quem pertence o quê e o que fazer se alguém usar o teu
                                trabalho sem permissão.
                            </p>

                            {SECCOES.map((s) => (
                                <section
                                    key={s.id}
                                    id={s.id}
                                    className="pt-4"
                                    style={{ scrollMarginTop: "1.5rem" }}
                                >
                                    <h2 className="h4 fw-bold mb-3">{s.titulo}</h2>
                                    {s.conteudo}
                                </section>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default Direitos;
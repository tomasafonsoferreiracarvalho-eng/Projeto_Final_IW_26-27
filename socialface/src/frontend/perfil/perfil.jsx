import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { utilizadorAtual, sair } from "../../lib/auth";
import {
    obterPerfil,
    obterPerfilPorId,
    atualizarPerfil,
    listarPublicacoes,
    criarPublicacao,
    alternarGosto,
    listarAmigos,
    estadoAmizade,
    pedirAmizade,
} from "../../lib/perfis";

// NOTA: ajusta os caminhos "../lib/..." conforme a pasta onde puseres este ficheiro.
// Se ele estiver em src/frontend/perfil/, o caminho certo é "../../lib/...".

const MAX_BIO = 160;
const CORES = ["#0d6efd", "#6f42c1", "#d63384", "#fd7e14", "#198754", "#0dcaf0"];

/* ----------------------------- Auxiliares ----------------------------- */

function iniciais(nome) {
    return nome
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join("");
}

function corDe(nome) {
    let soma = 0;
    for (const c of nome) soma += c.charCodeAt(0);
    return CORES[soma % CORES.length];
}

function tempoRelativo(iso) {
    const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
    if (min < 1) return "agora mesmo";
    if (min < 60) return `há ${min} min`;
    const h = Math.round(min / 60);
    if (h < 24) return `há ${h} h`;
    const d = Math.round(h / 24);
    if (d < 30) return `há ${d} ${d === 1 ? "dia" : "dias"}`;
    return new Date(iso).toLocaleDateString("pt-PT");
}

function mesAno(iso) {
    return new Date(iso).toLocaleDateString("pt-PT", { month: "long", year: "numeric" });
}

function Avatar({ nome, tamanho = 48, borda = false }) {
    return (
        <span
            className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-bold flex-shrink-0"
            style={{
                width: tamanho,
                height: tamanho,
                fontSize: tamanho * 0.38,
                background: corDe(nome),
                border: borda ? "5px solid #fff" : "none",
            }}
            aria-hidden="true"
        >
            {iniciais(nome)}
        </span>
    );
}

/* ------------------------- Janela de editar perfil ------------------------- */

function EditarPerfil({ perfil, aoGuardar, aoFechar }) {
    const [form, setForm] = useState({
        nome: perfil.nome,
        bio: perfil.bio,
        localizacao: perfil.localizacao,
    });
    const [aGuardar, setAGuardar] = useState(false);

    useEffect(() => {
        const aoTecla = (e) => e.key === "Escape" && aoFechar();
        document.addEventListener("keydown", aoTecla);
        return () => document.removeEventListener("keydown", aoTecla);
    }, [aoFechar]);

    const mudar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });
    const valido = form.nome.trim().length >= 2;

    const submeter = async (e) => {
        e.preventDefault();
        if (!valido || aGuardar) return;
        setAGuardar(true);
        await aoGuardar({ ...form, nome: form.nome.trim() });
        setAGuardar(false);
    };

    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ background: "rgba(11, 27, 58, 0.55)", zIndex: 1050 }}
            onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}
        >
            <form
                className="bg-white rounded-4 shadow p-4 w-100"
                style={{ maxWidth: "32rem" }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="titulo-editar"
                onSubmit={submeter}
            >
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <h2 id="titulo-editar" className="h4 fw-bold mb-0">Editar perfil</h2>
                    <button type="button" className="btn-close" aria-label="Fechar" onClick={aoFechar} />
                </div>

                <div className="mb-3">
                    <label htmlFor="ep-nome" className="form-label fw-semibold">Nome</label>
                    <input
                        id="ep-nome"
                        className="form-control rounded-3"
                        value={form.nome}
                        onChange={mudar("nome")}
                        maxLength={50}
                        autoFocus
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="ep-bio" className="form-label fw-semibold">Sobre ti</label>
                    <textarea
                        id="ep-bio"
                        className="form-control rounded-3"
                        rows={3}
                        value={form.bio}
                        onChange={mudar("bio")}
                        maxLength={MAX_BIO}
                    />
                    <div className="form-text text-end">{form.bio.length}/{MAX_BIO}</div>
                </div>

                <div className="mb-4">
                    <label htmlFor="ep-local" className="form-label fw-semibold">Localização</label>
                    <input
                        id="ep-local"
                        className="form-control rounded-3"
                        value={form.localizacao}
                        onChange={mudar("localizacao")}
                        maxLength={60}
                    />
                </div>

                <div className="d-flex justify-content-end gap-2">
                    <button type="button" className="btn btn-light rounded-pill px-4" onClick={aoFechar}>
                        Cancelar
                    </button>
                    <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={!valido || aGuardar}>
                        {aGuardar ? "A guardar..." : "Guardar"}
                    </button>
                </div>
            </form>
        </div>
    );
}

/* ------------------------------ Publicação ------------------------------ */

function Publicacao({ post, autor, aoGostar, podeGostar }) {
    return (
        <article className="bg-white rounded-4 shadow-sm p-4">
            <div className="d-flex align-items-center gap-3 mb-3">
                <Avatar nome={autor} tamanho={44} />
                <div>
                    <p className="fw-bold mb-0">{autor}</p>
                    <p className="text-muted small mb-0">{tempoRelativo(post.criado_em)}</p>
                </div>
            </div>

            <p className="mb-3" style={{ whiteSpace: "pre-wrap" }}>{post.texto}</p>

            <p className="text-muted small mb-2">
                <i className="bi bi-hand-thumbs-up-fill text-primary me-1" aria-hidden="true" />
                {post.gostos} · {post.comentarios} {post.comentarios === 1 ? "comentário" : "comentários"}
            </p>

            <div className="d-flex gap-2 border-top pt-2">
                <button
                    type="button"
                    className={`btn btn-sm rounded-pill px-3 ${post.gostei ? "btn-primary" : "btn-light"}`}
                    onClick={() => aoGostar(post.id)}
                    aria-pressed={post.gostei}
                    disabled={!podeGostar}
                    title={podeGostar ? undefined : "Inicia sessão para dar gosto"}
                >
                    <i className={`bi ${post.gostei ? "bi-hand-thumbs-up-fill" : "bi-hand-thumbs-up"} me-2`} aria-hidden="true" />
                    Gosto
                </button>
                <button type="button" className="btn btn-sm btn-light rounded-pill px-3" disabled>
                    <i className="bi bi-chat me-2" aria-hidden="true" />
                    Comentar
                </button>
            </div>
        </article>
    );
}

/* ------------------------- Mensagem de estado ------------------------- */

function Mensagem({ icone, titulo, texto, children }) {
    return (
        <main className="container py-5" style={{ maxWidth: "36rem" }}>
            <div className="bg-white rounded-4 shadow-sm p-5 text-center">
                <i className={`bi ${icone} fs-1 text-primary d-block mb-3`} aria-hidden="true" />
                <h1 className="h4 fw-bold">{titulo}</h1>
                <p className="text-muted">{texto}</p>
                {children}
            </div>
        </main>
    );
}

/* -------------------------------- Página -------------------------------- */

export default function Perfil() {
    // Rota esperada: /perfil/:username (e /perfil para o teu próprio perfil)
    const { username } = useParams();
    const navigate = useNavigate();

    const terminarSessao = async () => {
        try {
            await sair();
            navigate("/login");
        } catch (err) {
            console.error(err);
            setErro("Não foi possível terminar a sessão. Tenta outra vez.");
        }
    };

    const [estado, setEstado] = useState("a-carregar"); // a-carregar | ok | sem-sessao | nao-encontrado | erro
    const [eu, setEu] = useState(null); // utilizador com sessão (ou null)
    const [perfil, setPerfil] = useState(null);
    const [posts, setPosts] = useState([]);
    const [amigos, setAmigos] = useState([]);
    const [amizade, setAmizade] = useState("nenhuma");

    const [separador, setSeparador] = useState("publicacoes");
    const [novoPost, setNovoPost] = useState("");
    const [aPublicar, setAPublicar] = useState(false);
    const [aEditar, setAEditar] = useState(false);
    const [erro, setErro] = useState("");

    const eMeuPerfil = Boolean(eu && perfil && eu.id === perfil.id);

    // Carrega tudo da base de dados sempre que o username do endereço muda
    useEffect(() => {
        let cancelado = false;

        async function carregar() {
            setEstado("a-carregar");
            setSeparador("publicacoes");
            setErro("");
            try {
                const user = await utilizadorAtual();

                let p = null;
                if (username) p = await obterPerfil(username);
                else if (user) p = await obterPerfilPorId(user.id);
                else {
                    if (!cancelado) setEstado("sem-sessao");
                    return;
                }
                if (!p) {
                    if (!cancelado) setEstado("nao-encontrado");
                    return;
                }

                const [listaPosts, listaAmigos, relacao] = await Promise.all([
                    listarPublicacoes(p.id, user?.id),
                    listarAmigos(p.id),
                    user && user.id !== p.id ? estadoAmizade(user.id, p.id) : Promise.resolve("nenhuma"),
                ]);

                if (cancelado) return;
                setEu(user);
                setPerfil(p);
                setPosts(listaPosts);
                setAmigos(listaAmigos);
                setAmizade(relacao);
                setEstado("ok");
            } catch (e) {
                console.error(e);
                if (!cancelado) setEstado("erro");
            }
        }

        carregar();
        return () => {
            cancelado = true;
        };
    }, [username]);

    const publicar = async (e) => {
        e.preventDefault();
        const texto = novoPost.trim();
        if (!texto || aPublicar) return;
        setAPublicar(true);
        setErro("");
        try {
            const nova = await criarPublicacao(perfil.id, texto);
            setPosts((ps) => [nova, ...ps]);
            setNovoPost("");
        } catch (err) {
            console.error(err);
            setErro("Não foi possível publicar. Tenta outra vez.");
        } finally {
            setAPublicar(false);
        }
    };

    const aoGostar = async (id) => {
        if (!eu) return;
        const post = posts.find((p) => p.id === id);
        const mudar = (gostei) =>
            setPosts((ps) =>
                ps.map((p) =>
                    p.id === id ? { ...p, gostei, gostos: p.gostos + (gostei ? 1 : -1) } : p
                )
            );

        mudar(!post.gostei); // mostra logo, sem esperar pela BD
        try {
            await alternarGosto(id, eu.id, post.gostei);
        } catch (err) {
            console.error(err);
            mudar(post.gostei); // desfaz se falhar
            setErro("Não foi possível guardar o teu gosto.");
        }
    };

    const guardarPerfil = async (dados) => {
        try {
            const novo = await atualizarPerfil(perfil.id, dados);
            setPerfil(novo);
            setErro("");
        } catch (err) {
            console.error(err);
            setErro("Não foi possível guardar o perfil. Tenta outra vez.");
        }
        setAEditar(false);
    };

    const adicionarAmigo = async () => {
        try {
            await pedirAmizade(eu.id, perfil.id);
            setAmizade("enviado");
        } catch (err) {
            console.error(err);
            setErro("Não foi possível enviar o pedido de amizade.");
        }
    };

    /* ---- Estados da página ---- */

    if (estado === "a-carregar") {
        return (
            <main className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">A carregar perfil...</span>
                </div>
            </main>
        );
    }

    if (estado === "sem-sessao") {
        return (
            <Mensagem
                icone="bi-person-circle"
                titulo="Inicia sessão para ver o teu perfil"
                texto="Precisas de ter a sessão iniciada para veres a tua página."
            >
                <Link to="/login" className="btn btn-primary rounded-pill px-4">
                    Iniciar sessão
                </Link>
            </Mensagem>
        );
    }

    if (estado === "nao-encontrado") {
        return (
            <Mensagem
                icone="bi-emoji-frown"
                titulo="Este perfil não existe"
                texto="Confirma o endereço ou procura a pessoa de novo."
            />
        );
    }

    if (estado === "erro") {
        return (
            <Mensagem
                icone="bi-exclamation-triangle-fill"
                titulo="Não foi possível carregar o perfil"
                texto="Verifica a tua ligação à internet. Se és tu a programar, confirma as chaves no .env.local e as tabelas no Supabase."
            />
        );
    }

    const SEPARADORES = [
        { id: "publicacoes", nome: "Publicações" },
        { id: "sobre", nome: "Sobre" },
        { id: "amigos", nome: "Amigos" },
    ];

    const primeiroNome = perfil.nome.split(" ")[0];

    return (
        <main className="container py-4" style={{ maxWidth: "62rem" }}>
            <title>Perfil</title>
            <meta name="description" content="Perfil do usuário" />
            {erro && (
                <div className="alert alert-danger d-flex justify-content-between align-items-center rounded-4" role="alert">
                    <span>{erro}</span>
                    <button type="button" className="btn-close" aria-label="Fechar aviso" onClick={() => setErro("")} />
                </div>
            )}

            {/* Capa + cabeçalho do perfil */}
            <section className="bg-white rounded-5 shadow-sm overflow-hidden mb-4">
                <div
                    className="position-relative"
                    style={{
                        height: "13rem",
                        background: "linear-gradient(135deg, #0d6efd 0%, #0a3fa8 100%)",
                    }}
                >
                    <i
                        className="bi bi-chat-fill position-absolute"
                        aria-hidden="true"
                        style={{ right: "2rem", bottom: "-3rem", fontSize: "11rem", color: "#fff", opacity: 0.12, lineHeight: 1 }}
                    />
                </div>

                <div className="px-4 px-md-5 pb-3">
                    <div className="d-flex flex-column flex-md-row align-items-md-end gap-3 position-relative" style={{ marginTop: "-4.5rem" }}>
                        <Avatar nome={perfil.nome} tamanho={140} borda />
                        <div className="flex-grow-1 pb-md-2">
                            <h1 className="h3 fw-bold mb-0">{perfil.nome}</h1>
                            <p className="text-muted mb-0">@{perfil.username}</p>
                        </div>
                        <div className="pb-md-2">
                            {eMeuPerfil ? (
                                <div className="d-flex gap-2">
                                    <button type="button" className="btn btn-primary rounded-pill px-4" onClick={() => setAEditar(true)}>
                                        <i className="bi bi-pencil-fill me-2" aria-hidden="true" />
                                        Editar perfil
                                    </button>
                                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={terminarSessao}>
                                        <i className="bi bi-box-arrow-right me-2" aria-hidden="true" />
                                        Sair
                                    </button>
                                </div>
                            ) : !eu ? (
                                <Link to="/login" className="btn btn-outline-primary rounded-pill px-4">
                                    Inicia sessão para adicionar
                                </Link>
                            ) : amizade === "nenhuma" ? (
                                <button type="button" className="btn btn-primary rounded-pill px-4" onClick={adicionarAmigo}>
                                    <i className="bi bi-person-plus-fill me-2" aria-hidden="true" />
                                    Adicionar amigo
                                </button>
                            ) : (
                                <button type="button" className="btn btn-outline-secondary rounded-pill px-4" disabled>
                                    {amizade === "enviado" && "Pedido enviado"}
                                    {amizade === "recebido" && "Pediu-te amizade"}
                                    {amizade === "amigos" && (
                                        <>
                                            <i className="bi bi-check-lg me-2" aria-hidden="true" />
                                            Amigos
                                        </>
                                    )}
                                </button>
                            )}

                        </div>

                    </div>

                    {perfil.bio && <p className="mt-3 mb-2">{perfil.bio}</p>}

                    <p className="text-muted small mb-3">
                        <strong className="text-body">{posts.length}</strong> publicações ·{" "}
                        <strong className="text-body">{amigos.length}</strong> amigos
                    </p>

                    <ul className="nav nav-pills gap-1 border-top pt-3" role="tablist">
                        {SEPARADORES.map((s) => (
                            <li className="nav-item" key={s.id} role="presentation">
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={separador === s.id}
                                    className={`nav-link rounded-pill px-4 ${separador === s.id ? "active" : "text-body"}`}
                                    onClick={() => setSeparador(s.id)}
                                >
                                    {s.nome}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <div className="row g-4">
                {/* Coluna esquerda: informações e amigos */}
                <aside className="col-lg-4">
                    <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
                        <h2 className="h5 fw-bold mb-3">Informações</h2>
                        <ul className="list-unstyled mb-0">
                            {perfil.localizacao && (
                                <li className="mb-2">
                                    <i className="bi bi-geo-alt-fill text-primary me-2" aria-hidden="true" />
                                    {perfil.localizacao}
                                </li>
                            )}
                            <li>
                                <i className="bi bi-calendar-heart-fill text-primary me-2" aria-hidden="true" />
                                Na socialface desde {mesAno(perfil.criado_em)}
                            </li>
                        </ul>
                    </div>

                    <div className="bg-white rounded-4 shadow-sm p-4">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                            <h2 className="h5 fw-bold mb-0">Amigos</h2>
                            {amigos.length > 0 && (
                                <button type="button" className="btn btn-link btn-sm text-decoration-none p-0" onClick={() => setSeparador("amigos")}>
                                    Ver todos
                                </button>
                            )}
                        </div>
                        {amigos.length === 0 ? (
                            <p className="text-muted mb-0">Ainda não há amigos.</p>
                        ) : (
                            <div className="row g-2">
                                {amigos.slice(0, 6).map((a) => (
                                    <div className="col-4 text-center" key={a.id}>
                                        <Link to={`/perfil/${a.username}`} className="text-decoration-none text-body">
                                            <Avatar nome={a.nome} tamanho={64} />
                                            <p className="small mt-1 mb-0 text-truncate">{a.nome.split(" ")[0]}</p>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </aside>

                {/* Coluna direita: separadores */}
                <div className="col-lg-8">
                    {separador === "publicacoes" && (
                        <div className="d-flex flex-column gap-4">
                            {eMeuPerfil && (
                                <form className="bg-white rounded-4 shadow-sm p-4" onSubmit={publicar}>
                                    <div className="d-flex gap-3">
                                        <Avatar nome={perfil.nome} tamanho={44} />
                                        <div className="flex-grow-1">
                                            <label htmlFor="novo-post" className="visually-hidden">Nova publicação</label>
                                            <textarea
                                                id="novo-post"
                                                className="form-control border-0 bg-light rounded-4"
                                                rows={3}
                                                placeholder={`Em que estás a pensar, ${primeiroNome}?`}
                                                value={novoPost}
                                                onChange={(e) => setNovoPost(e.target.value)}
                                                maxLength={500}
                                            />
                                            <div className="d-flex align-items-center justify-content-between mt-2">
                                                <span className="text-muted small">{novoPost.length}/500</span>
                                                <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={!novoPost.trim() || aPublicar}>
                                                    {aPublicar ? "A publicar..." : "Publicar"}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            )}

                            {posts.length === 0 ? (
                                <div className="bg-white rounded-4 shadow-sm p-5 text-center text-muted">
                                    <i className="bi bi-chat-square-text fs-1 d-block mb-2" aria-hidden="true" />
                                    {eMeuPerfil ? "Ainda não publicaste nada. Escreve a primeira!" : "Ainda não há publicações."}
                                </div>
                            ) : (
                                posts.map((p) => (
                                    <Publicacao key={p.id} post={p} autor={perfil.nome} aoGostar={aoGostar} podeGostar={Boolean(eu)} />
                                ))
                            )}
                        </div>
                    )}

                    {separador === "sobre" && (
                        <div className="bg-white rounded-4 shadow-sm p-4 p-md-5">
                            <h2 className="h4 fw-bold mb-4">Sobre {primeiroNome}</h2>
                            <dl className="row mb-0">
                                <dt className="col-sm-4">Nome</dt>
                                <dd className="col-sm-8">{perfil.nome}</dd>
                                <dt className="col-sm-4">Nome de utilizador</dt>
                                <dd className="col-sm-8">@{perfil.username}</dd>
                                <dt className="col-sm-4">Biografia</dt>
                                <dd className="col-sm-8">{perfil.bio || "Sem biografia."}</dd>
                                <dt className="col-sm-4">Localização</dt>
                                <dd className="col-sm-8">{perfil.localizacao || "Não indicada."}</dd>
                                <dt className="col-sm-4">Membro desde</dt>
                                <dd className="col-sm-8 mb-0">{mesAno(perfil.criado_em)}</dd>
                            </dl>
                        </div>
                    )}

                    {separador === "amigos" && (
                        <div className="bg-white rounded-4 shadow-sm p-4 p-md-5">
                            <h2 className="h4 fw-bold mb-4">Amigos ({amigos.length})</h2>
                            {amigos.length === 0 ? (
                                <p className="text-muted mb-0">Ainda não há amigos.</p>
                            ) : (
                                <div className="row g-3">
                                    {amigos.map((a) => (
                                        <div className="col-sm-6" key={a.id}>
                                            <Link
                                                to={`/perfil/${a.username}`}
                                                className="d-flex align-items-center gap-3 border rounded-4 p-3 text-decoration-none text-body"
                                            >
                                                <Avatar nome={a.nome} tamanho={52} />
                                                <span className="fw-semibold">{a.nome}</span>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {aEditar && (
                <EditarPerfil perfil={perfil} aoGuardar={guardarPerfil} aoFechar={() => setAEditar(false)} />
            )}
        </main>
    );
}
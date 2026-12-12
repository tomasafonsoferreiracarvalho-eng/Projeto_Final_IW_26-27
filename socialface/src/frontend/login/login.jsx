import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { entrar, registar, utilizadorAtual } from "../../lib/auth";
import { obterPerfil } from "../../lib/perfis";

// Este ficheiro deve ficar em src/frontend/login/login.jsx
// (se mudares de pasta, ajusta os caminhos "../../lib/...")

const LOGO = `${process.env.PUBLIC_URL}/socialface-logo.svg`;
const USERNAME_OK = /^[a-z0-9._]{3,30}$/;

const VANTAGENS = [
  { icon: "bi-people-fill", texto: "Liga-te aos teus amigos" },
  { icon: "bi-chat-dots-fill", texto: "Conversa no FaceMessage" },
  { icon: "bi-bag-fill", texto: "Compra e vende na Loja" },
];

// Traduz os erros do Supabase para mensagens que as pessoas percebem
function traduzirErro(err) {
  const msg = (err?.message || "").toLowerCase();
  if (msg.includes("invalid login")) return "Email ou palavra-passe incorretos.";
  if (msg.includes("email not confirmed")) return "Ainda não confirmaste o teu email. Vê a tua caixa de correio.";
  if (msg.includes("already registered")) return "Já existe uma conta com este email.";
  if (msg.includes("password should")) return "A palavra-passe é demasiado fraca. Usa pelo menos 8 caracteres.";
  if (msg.includes("rate limit")) return "Demasiadas tentativas. Espera um pouco e tenta outra vez.";
  if (msg.includes("fetch") || msg.includes("network")) return "Sem ligação ao servidor. Verifica a tua internet.";
  return "Algo correu mal. Tenta outra vez.";
}

// Campo de palavra-passe com botão para mostrar/esconder
function CampoPassword({ id, valor, aoMudar, autoComplete, ajuda }) {
  const [visivel, setVisivel] = useState(false);
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label fw-semibold">Palavra-passe</label>
      <div className="input-group">
        <input
          id={id}
          type={visivel ? "text" : "password"}
          className="form-control form-control-lg rounded-start-pill ps-4"
          value={valor}
          onChange={aoMudar}
          autoComplete={autoComplete}
          required
        />
        <button
          type="button"
          className="btn btn-outline-secondary rounded-end-pill px-3"
          onClick={() => setVisivel(!visivel)}
          aria-label={visivel ? "Esconder palavra-passe" : "Mostrar palavra-passe"}
        >
          <i className={`bi ${visivel ? "bi-eye-slash-fill" : "bi-eye-fill"}`} aria-hidden="true" />
        </button>
      </div>
      {ajuda && <div className="form-text">{ajuda}</div>}
    </div>
  );
}

export default function Login({ modoInicial = "entrar" }) {
  const navigate = useNavigate();

  const [modo, setModo] = useState(modoInicial); // "entrar" | "registo"
  const [form, setForm] = useState({ nome: "", username: "", email: "", password: "", aceito: false });
  const [erro, setErro] = useState("");
  const [aEnviar, setAEnviar] = useState(false);
  const [aConfirmar, setAConfirmar] = useState(false); // pedir para confirmar o email

  // Se já tem sessão iniciada, vai direto para o perfil
  useEffect(() => {
    let ativo = true;
    utilizadorAtual()
      .then((u) => ativo && u && navigate("/perfil", { replace: true }))
      .catch(() => {});
    return () => {
      ativo = false;
    };
  }, [navigate]);

  const mudar = (campo) => (e) => {
    let valor = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    if (campo === "username") valor = valor.toLowerCase();
    setForm({ ...form, [campo]: valor });
  };

  const trocarModo = (novo) => {
    setModo(novo);
    setErro("");
    setAConfirmar(false);
  };

  const submeter = async (e) => {
    e.preventDefault();
    if (aEnviar) return;
    setErro("");

    const email = form.email.trim();

    // Validações do registo, antes de falar com o servidor
    if (modo === "registo") {
      if (form.nome.trim().length < 2) return setErro("O nome tem de ter pelo menos 2 letras.");
      if (!USERNAME_OK.test(form.username))
        return setErro("O nome de utilizador deve ter 3 a 30 caracteres: letras minúsculas, números, ponto ou _.");
      if (form.password.length < 8) return setErro("A palavra-passe deve ter pelo menos 8 caracteres.");
      if (!form.aceito) return setErro("Para criares conta, tens de aceitar os Termos e a Política de Privacidade.");
    }

    setAEnviar(true);
    try {
      if (modo === "entrar") {
        await entrar(email, form.password);
        navigate("/perfil");
        return;
      }

      // Registo: confirma primeiro que o username está livre
      const existente = await obterPerfil(form.username);
      if (existente) {
        setErro("Esse nome de utilizador já está a ser usado. Escolhe outro.");
        return;
      }

      const resposta = await registar({
        email,
        password: form.password,
        nome: form.nome.trim(),
        username: form.username,
      });

      // O Supabase devolve um utilizador sem identidades quando o email já existe
      if (resposta.user?.identities?.length === 0) {
        setErro("Já existe uma conta com este email.");
        return;
      }

      if (resposta.session) navigate("/perfil"); // entrou logo
      else setAConfirmar(true); // falta confirmar o email
    } catch (err) {
      console.error(err);
      setErro(traduzirErro(err));
    } finally {
      setAEnviar(false);
    }
  };

  return (
    <main className="container py-5" style={{ maxWidth: "62rem" }}>
        <title>Login</title>
      <div className="row g-0 bg-white rounded-5 shadow-sm overflow-hidden">
        {/* Painel da marca (só em ecrãs grandes) */}
        <div
          className="col-lg-5 d-none d-lg-flex flex-column justify-content-between text-white p-5 position-relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #0d6efd 0%, #0a3fa8 100%)" }}
        >
          <i
            className="bi bi-chat-fill position-absolute"
            aria-hidden="true"
            style={{ right: "-2rem", bottom: "-3rem", fontSize: "16rem", opacity: 0.12, lineHeight: 1 }}
          />
          <div className="position-relative">
            <span className="d-inline-flex bg-white rounded-pill px-3 py-2 shadow-sm">
              <img src={LOGO} alt="socialface" height="34" />
            </span>
            <h1 className="display-6 fw-bold mt-5 mb-3">Tudo o que gostas, num só sítio.</h1>
            <p className="fs-5 mb-0">Entra na comunidade da socialface.</p>
          </div>
          <ul className="list-unstyled mb-0 position-relative">
            {VANTAGENS.map((v) => (
              <li key={v.texto} className="d-flex align-items-center gap-3 mb-3">
                <span
                  className="d-inline-flex align-items-center justify-content-center rounded-circle bg-white text-primary flex-shrink-0"
                  style={{ width: 40, height: 40 }}
                >
                  <i className={`bi ${v.icon}`} aria-hidden="true" />
                </span>
                {v.texto}
              </li>
            ))}
          </ul>
        </div>

        {/* Formulário */}
        <div className="col-lg-7 p-4 p-md-5">
          {aConfirmar ? (
            <div className="text-center py-4">
              <i className="bi bi-envelope-check-fill text-primary fs-1 d-block mb-3" aria-hidden="true" />
              <h2 className="h3 fw-bold">Confirma o teu email</h2>
              <p className="text-muted mb-4">
                Enviámos uma ligação para <strong className="text-body">{form.email.trim()}</strong>.
                Abre o email e clica nela para ativares a conta.
              </p>
              <button type="button" className="btn btn-primary rounded-pill px-4" onClick={() => trocarModo("entrar")}>
                Já confirmei, entrar
              </button>
            </div>
          ) : (
            <>
              <ul className="nav nav-pills nav-fill bg-light rounded-pill p-1 mb-4" role="tablist">
                {[
                  { id: "entrar", nome: "Entrar" },
                  { id: "registo", nome: "Criar conta" },
                ].map((m) => (
                  <li className="nav-item" key={m.id} role="presentation">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={modo === m.id}
                      className={`nav-link rounded-pill ${modo === m.id ? "active" : "text-body"}`}
                      onClick={() => trocarModo(m.id)}
                    >
                      {m.nome}
                    </button>
                  </li>
                ))}
              </ul>

              <h2 className="h3 fw-bold mb-1">
                {modo === "entrar" ? "Bem-vindo de volta" : "Cria a tua conta"}
              </h2>
              <p className="text-muted mb-4">
                {modo === "entrar"
                  ? "Entra com o teu email e palavra-passe."
                  : "É rápido e não custa nada."}
              </p>

              {erro && (
                <div className="alert alert-danger rounded-4" role="alert" aria-live="polite">
                  {erro}
                </div>
              )}

              <form onSubmit={submeter} noValidate>
                {modo === "registo" && (
                  <>
                    <div className="mb-3">
                      <label htmlFor="lg-nome" className="form-label fw-semibold">Nome</label>
                      <input
                        id="lg-nome"
                        className="form-control form-control-lg rounded-pill px-4"
                        value={form.nome}
                        onChange={mudar("nome")}
                        maxLength={50}
                        autoComplete="name"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="lg-user" className="form-label fw-semibold">Nome de utilizador</label>
                      <div className="input-group">
                        <span className="input-group-text rounded-start-pill ps-4">@</span>
                        <input
                          id="lg-user"
                          className="form-control form-control-lg rounded-end-pill"
                          value={form.username}
                          onChange={mudar("username")}
                          maxLength={30}
                          autoComplete="username"
                          required
                        />
                      </div>
                      <div className="form-text">
                        3 a 30 caracteres: letras minúsculas, números, ponto ou _.
                      </div>
                    </div>
                  </>
                )}

                <div className="mb-3">
                  <label htmlFor="lg-email" className="form-label fw-semibold">Email</label>
                  <input
                    id="lg-email"
                    type="email"
                    className="form-control form-control-lg rounded-pill px-4"
                    value={form.email}
                    onChange={mudar("email")}
                    autoComplete="email"
                    required
                  />
                </div>

                <CampoPassword
                  id="lg-pass"
                  valor={form.password}
                  aoMudar={mudar("password")}
                  autoComplete={modo === "entrar" ? "current-password" : "new-password"}
                  ajuda={modo === "registo" ? "Pelo menos 8 caracteres." : undefined}
                />

                {modo === "registo" && (
                  <div className="form-check mb-4">
                    <input
                      id="lg-aceito"
                      type="checkbox"
                      className="form-check-input"
                      checked={form.aceito}
                      onChange={mudar("aceito")}
                    />
                    <label htmlFor="lg-aceito" className="form-check-label">
                      Li e aceito os <Link to="/termos-e-condicoes">Termos e Condições</Link> e a{" "}
                      <Link to="/privacidade">Política de Privacidade</Link>.
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  className={`btn btn-primary btn-lg rounded-pill w-100 ${modo === "entrar" ? "mt-3" : ""}`}
                  disabled={aEnviar}
                >
                  {aEnviar ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                      A aguardar...
                    </>
                  ) : modo === "entrar" ? (
                    "Entrar"
                  ) : (
                    "Criar conta"
                  )}
                </button>
              </form>

              <p className="text-center text-muted mt-4 mb-0">
                {modo === "entrar" ? "Ainda não tens conta? " : "Já tens conta? "}
                <button
                  type="button"
                  className="btn btn-link p-0 align-baseline text-decoration-none fw-semibold"
                  onClick={() => trocarModo(modo === "entrar" ? "registo" : "entrar")}
                >
                  {modo === "entrar" ? "Cria uma" : "Entra"}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
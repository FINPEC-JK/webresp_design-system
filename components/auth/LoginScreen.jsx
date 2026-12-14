import React from "react";

const DEFAULT_NOTES = [
  { title: "Correções de validação", items: [] },
  { title: "Evolução da plataforma", items: [] },
  { title: "Requisitos funcionais", items: [] },
  { title: "Requisitos não funcionais", items: [] },
];

function MsLogo() {
  const sq = (bg) => <span style={{ width: 12, height: 12, background: bg, display: "block" }} />;
  return (
    <span aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "12px 12px", gap: 2 }}>
      {sq("#F25022")}{sq("#7FBA00")}{sq("#00A4EF")}{sq("#FFB900")}
    </span>
  );
}

function Chevron({ open }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={open ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} /></svg>;
}

/**
 * Standard FINPEC login screen (padrão PMC², dez/2026): painel escuro com 35% da
 * largura (mínimo 400px) com identidade, texto e acesso (SSO, e-mail + senha ou
 * ambos) + imagem do produto à direita, aba vertical de notas de versão (só o
 * número da versão), selo do ambiente e botão de tema. No celular, uma coluna.
 */
export function LoginScreen({
  logoSrc = "",
  systemName = "",
  systemTagline = "",
  title = "",
  description = "",
  heading = "Acesse sua conta",
  subheading = null,
  methods = "sso",
  ssoLabel = "Entrar com Microsoft (SSO)",
  emailLabel = "E-mail de acesso",
  onSso,
  onSubmit,
  forgotLabel = "Esqueci minha senha",
  onForgot,
  recoveryAvailable = true,
  recoveryUnavailableText = "A recuperação de senha por e-mail não está disponível neste ambiente. Procure o administrador.",
  environment = null,
  theme = null,
  onToggleTheme,
  footnote = null,
  imageSrc = "",
  release = null,
  releaseNotes = DEFAULT_NOTES,
  defaultReleaseOpen = false,
  className = "",
}) {
  const [open, setOpen] = React.useState(defaultReleaseOpen);
  const [user, setUser] = React.useState("");
  const [pass, setPass] = React.useState("");
  const [showPass, setShowPass] = React.useState(false);
  const showSso = methods === "sso" || methods === "both";
  const showPwd = methods === "password" || methods === "both";
  const sub = subheading != null ? subheading : (methods === "sso"
    ? "Use sua conta corporativa Microsoft para acessar a plataforma."
    : methods === "password" ? "Informe seu e-mail de acesso e senha para acessar a plataforma."
    : "Entre com sua conta Microsoft ou com seu e-mail de acesso e senha.");
  const note = footnote != null ? footnote : (methods === "sso" ? "O reset de senha é feito pelo botão acima" : null);

  const inputS = { width: "100%", boxSizing: "border-box", height: 48, padding: "0 14px", background: "#1A1917", border: "1px solid #34322D", borderRadius: 6, color: "#F2EFE9", font: "400 15px/1 var(--font-ui)", outline: "none" };
  const labelS = { display: "block", font: "500 13px/1 var(--font-ui)", color: "#BDB8AE", marginBottom: 8 };
  const eye = (off) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{off ? <><path d="M10.7 5.1A9.8 9.8 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-2.2 3M6.6 6.6C3.9 8.4 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M2 2l20 20"/></> : <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>}</svg>;
  const sunMoon = theme === "dark"
    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>;

  return (
    <div className={["fp-login", className].filter(Boolean).join(" ")}>
      <div className="fp-login-panel">
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {logoSrc ? <img src={logoSrc} alt="FINPEC" style={{ width: 104, height: "auto", flex: "none" }} /> : <span style={{ font: "var(--fw-bold) 20px/1 var(--font-display)", letterSpacing: "var(--ls-brand)" }}>FINPEC</span>}
          {(systemName || systemTagline) && (
            <div style={{ minWidth: 0 }}>
              {systemName && <div style={{ font: "500 26px/1.1 var(--font-display)", color: "#fff" }}>{systemName}</div>}
              {systemTagline && <div style={{ font: "400 13px/1.3 var(--font-ui)", color: "#C9C5BD", textTransform: "uppercase", marginTop: 12 }}>{systemTagline}</div>}
            </div>
          )}
        </div>
        {title && <h1 style={{ font: "600 26px/1.2 var(--font-display)", letterSpacing: "-0.01em", color: "#fff", margin: "28px 0 0", textWrap: "balance" }}>{title}</h1>}
        {description && <p style={{ font: "400 14px/1.5 var(--font-ui)", color: "#C9C5BD", margin: "14px 0 0", textWrap: "pretty" }}>{description}</p>}
        <div style={{ marginTop: "auto", paddingTop: 24 }}>
          <h2 style={{ font: "600 22px/1.2 var(--font-display)", color: "#fff", margin: 0 }}>{heading}</h2>
          <p style={{ font: "400 13px/1.45 var(--font-ui)", color: "#C9C5BD", margin: "14px 0 26px" }}>{sub}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {showSso && (
              <button type="button" onClick={onSso} style={{ height: 48, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, background: "#fff", color: "#1B1A17", border: "1px solid #D9D6CF", borderRadius: 4, font: "500 15px/1 var(--font-ui)", cursor: "pointer" }}>
                <MsLogo />{ssoLabel}
              </button>
            )}
            {methods === "both" && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#8C877D", font: "500 12px/1 var(--font-ui)", textTransform: "uppercase", letterSpacing: ".08em" }}>
                <span style={{ flex: 1, height: 1, background: "#2E2C28" }} />ou<span style={{ flex: 1, height: 1, background: "#2E2C28" }} />
              </div>
            )}
            {showPwd && (
              <form onSubmit={(e) => { e.preventDefault(); if (onSubmit) onSubmit({ user: user, password: pass }); }} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <label><span style={labelS}>{emailLabel} *</span><input style={inputS} type="email" value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" required /></label>
                <label><span style={labelS}>Senha *</span>
                  <span style={{ position: "relative", display: "block" }}>
                    <input style={Object.assign({}, inputS, { paddingRight: 46 })} type={showPass ? "text" : "password"} value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="current-password" required />
                    <button type="button" className="fp-login-eye" onClick={() => setShowPass(!showPass)} aria-label={showPass ? "Ocultar senha" : "Mostrar senha"} aria-pressed={showPass}>{eye(showPass)}</button>
                  </span>
                </label>
                <button type="submit" style={{ height: 48, width: "100%", background: "var(--primary)", color: "#fff", border: 0, borderRadius: 4, font: "600 15px/1 var(--font-ui)", cursor: "pointer", marginTop: 4 }}>Entrar</button>
                {recoveryAvailable
                  ? <a href="#" onClick={(e) => { e.preventDefault(); if (onForgot) onForgot(); }} style={{ alignSelf: "center", color: "#9DB8EC", font: "500 13px/1 var(--font-ui)", textDecoration: "none" }}>{forgotLabel}</a>
                  : <p role="note" style={{ margin: 0, font: "400 12.5px/1.45 var(--font-ui)", color: "#C9C5BD", textAlign: "center" }}>{recoveryUnavailableText}</p>}
              </form>
            )}
          </div>
          {note && <p style={{ font: "400 12px/1.4 var(--font-ui)", color: "#C9C5BD", margin: "40px 0 0" }}>{note}</p>}
          {release && <p style={{ font: "400 11px/1 var(--font-mono)", color: "#8C877D", margin: "32px 0 0" }}>Build {release}</p>}
        </div>
      </div>
      <div className="fp-login-image" style={imageSrc ? { backgroundImage: "url(\"" + imageSrc + "\")" } : undefined}>
        {(environment || onToggleTheme) && (
          <div className="fp-login-tools">
            {onToggleTheme && <button type="button" className="fp-login-theme" onClick={onToggleTheme} aria-label={theme === "dark" ? "Mudar para o modo claro" : "Mudar para o modo escuro"}>{sunMoon}</button>}
            {environment && <span className="fp-login-env">{environment}</span>}
          </div>
        )}
        <div className="fp-login-tab">
          {open && (
            <div className="fp-login-notes" role="dialog" aria-label="Notas de versão">
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
                <span style={{ font: "600 15px/1.2 var(--font-ui)" }}>Release notes</span>
                {release && <span style={{ font: "400 11px/1 var(--font-mono)", color: "#756F63" }}>{release}</span>}
              </div>
              {releaseNotes.map((s, i) => (
                <details key={i} style={{ borderLeft: "2px solid #E6E8EE", padding: "4px 8px", font: "400 14px/1.5 var(--font-ui)" }}>
                  <summary style={{ cursor: "pointer" }}>{s.title}</summary>
                  {s.items && s.items.length > 0 && <ul style={{ margin: "6px 0 4px", paddingLeft: 20, color: "#4A4740" }}>{s.items.map((it, j) => <li key={j}>{it}</li>)}</ul>}
                </details>
              ))}
            </div>
          )}
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Release notes"
            style={{ width: 42, height: 360, flex: "0 0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: "74px 0 0", background: "#fff", border: open ? 0 : "2px solid var(--primary)", borderLeft: 0, borderRadius: "0 10px 10px 0", color: "var(--primary)", cursor: "pointer", boxSizing: "border-box" }}>
            <Chevron open={open} />
            <span style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", font: "500 14px/1 var(--font-ui)", whiteSpace: "nowrap" }}>
              {release ? release + " " : ""}Release notes
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

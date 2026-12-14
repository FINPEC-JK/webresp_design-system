# LoginScreen

Tela de login padrão de todo sistema FINPEC: painel escuro à esquerda com marca, texto e formulário, foto do produto à direita e aba vertical de notas de versão.

Referência visual: PMC² em produção (build 0.2.0122, dez/2026). Código neste padrão desde a v2.0.0 (14/12/2026).

```jsx
<LoginScreen
  logoSrc="assets/finpec-mark.png"
  systemName="PMC²" systemTagline="Project Management Control Centre"
  title="Do planejamento à entrega, com controle e rastreabilidade."
  description="Projetos, entregas e ciclos de teste em um só lugar."
  methods="both" onSso={sso} onSubmit={({ user, password }) => login(user, password)}
  imageSrc={imagemConfigurada} release="0.2.0122"
  environment="Homologação" theme={theme} onToggleTheme={alternarTema} />
```

Props novas: `emailLabel` (padrão "E-mail de acesso"; `onSubmit` continua entregando `{ user, password }`, com o e-mail em `user`), `recoveryAvailable`/`recoveryUnavailableText`, `environment` (omitir em produção), `theme` + `onToggleTheme`. A senha tem mostrar/ocultar embutido.

- **Composição:** painel com 35% da largura (mínimo `login-panel-min`, 400px), sempre escuro, nos dois temas; a imagem cobre o resto, com enquadramento central e sem overlay.
- **`methods`** (definido pela configuração do ambiente): `"sso"` (botão branco "Entrar com Microsoft (SSO)"), `"password"` (e-mail de acesso, senha com mostrar/ocultar, "Entrar", "Esqueci minha senha") ou `"both"` (SSO, divisor "ou", formulário).
- **Recuperação:** sem recuperação por e-mail no ambiente, mostre um aviso de indisponibilidade no lugar do link.
- **Notas de versão:** aba de `release-tab-w` (42px) na divisa entre painel e imagem, com a versão (só o número, sem códigos de RE). Abre um painel de até `release-panel-max` (390px) sobre a imagem, sem mover o formulário, com tópicos por tipo e módulo, itens expansíveis e "Ver detalhe". Ids técnicos de componentes só em desenvolvimento e homologação.
- **Imagem:** administrada em Configurações pelo Master (envio, histórico, escolha fixa ou alternância a cada 15 s); o produto traz imagens padrão.
- **Tema e ambiente:** sol/lua e selo do ambiente no canto superior direito; no celular, no canto inferior direito.
- **Celular:** uma coluna, sem a imagem, com a aba de notas na borda esquerda.
- O consumidor fornece a marca, os textos, os métodos, as funções de acesso, a imagem configurada, o build/release e o nome do ambiente.

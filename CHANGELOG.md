# Changelog — FINPEC Design System

Todas as mudanças relevantes do design system ficam registradas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/); versões seguem [SemVer](https://semver.org/lang/pt-BR/) conforme as regras de [`docs/versionamento.md`](docs/versionamento.md).

## [Não lançado]

_Nada ainda._

## [2.0.0] — 2026-12-14

Novas definições de login e menu lateral (padrão do PMC², build 0.2.0122) e padrão de Kanban do FINPEC On Demand. **Substituem as definições anteriores**: o jeito antigo deixou de existir no código e na documentação.

### Novas definições (substituem as anteriores)
- **Menu lateral (`Sidebar`)**
  - A cor segue o tema da aplicação: branco no claro, `--side-app-dark` no escuro. Não há mais variantes de cor.
  - Marca com símbolo FINPEC (1,3×), sigla do sistema e subtítulo (`brandSub`).
  - Itens de 44px, rótulos de 13px, ícones de 20px; alinhamento 24/60 (principal) e 56/92 (subitens).
  - Subitens com ícone próprio.
  - Itens desabilitados (`disabled`) para o grupo "Em desenvolvimento".
  - Rodapé: tema → **data** no fuso `America/Sao_Paulo` ("13 de dez. de 2026"; "13/12" no compacto), **sem hora** → usuário e Sair → código do release só com o número da versão.
  - No celular (até 760px, dentro de `.fp-app`): gaveta de 284px (`drawerOpen`/`onCloseDrawer`).
- **Tela de login (`LoginScreen`)**
  - Painel escuro com 35% da largura (mínimo 400px) e imagem do produto no restante.
  - Acesso por SSO ("Entrar com Microsoft (SSO)"), **E-mail de acesso** + senha (com mostrar/ocultar) ou ambos; "Esqueci minha senha" ou aviso de recuperação indisponível (`recoveryAvailable`).
  - Selo do ambiente (`environment`) e botão de tema (`theme`/`onToggleTheme`) no canto superior direito; no celular, no canto inferior direito.
  - Aba de notas de versão com 42px e painel de até 390px, com a versão só pelo número.
  - Celular: uma coluna, sem a imagem.
- **Kanban:** padrão web e da versão instalada (PWA) em `docs/kanban/`, com o formato real do cartão do FOD, responsabilidades por sistema e roteiro de implementação (referências estáticas; ainda sem componente no bundle).

### Removido
- `Sidebar`: prop `variant` e as variantes `dark` (cromo escuro fixo), `light` e `white`; prop `showTime` (hora no rodapé).
- `LoginScreen`: rótulo "Usuário" e a prop `emailLabel`.
- `ui_kits/painel/menu-opcoes.html` (comparação das antigas variantes do menu).

### Adicionado
- Tokens: `--side-app-dark`, `--sidebar-drawer-w`, `--nav-item-h`, `--nav-icon`, `--login-panel-min`, `--release-tab-w`, `--release-panel-max`, `--kanban-col-w`, `--kanban-col-collapsed`, `--kanban-bp`.
- `scripts/rebuild-bundle.ts` (recompila blocos do `_ds_bundle.js`) e `scripts/release.sh` (tag + release no GitHub).
- Controle de versão: `VERSION`, este `CHANGELOG.md` e `docs/versionamento.md`.

### Para migrar
- Remova `variant` e `showTime` das chamadas de `Sidebar` e passe `theme` (o mesmo do botão sol/lua).
- Remova `emailLabel` de `LoginScreen`; o `onSubmit` continua entregando `{ user, password }`, com o e-mail em `user`.

## [1.1.0] — 2026-10-29

### Adicionado
- `LoginScreen` (painel escuro, imagem full-bleed, SSO / usuário e senha / ambos, aba "Release notes").
- `Sidebar`: rodapé com tema, data e hora, usuário, Sair e release; submenus expansíveis (`children`); variantes `light` e `white`.
- Logo branco (`assets/finpec-logo-branco.png`) e imagem aérea do FOXEN-AI.

## [1.0.0] — 2026-09-04

### Adicionado
- Primeira versão versionada: tokens (cores, tipografia, espaçamento), componentes React (core, forms, data, feedback, media, navigation), UI kits do Painel e do FOXEN-AI, guias de especímen e bundle `_ds_bundle.js`.

[Não lançado]: https://github.com/FINPEC-JK/webresp_design-system/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/FINPEC-JK/webresp_design-system/compare/v1.1.0...v2.0.0
[1.1.0]: https://github.com/FINPEC-JK/webresp_design-system/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/FINPEC-JK/webresp_design-system/releases/tag/v1.0.0

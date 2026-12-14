# Changelog — FINPEC Design System

Todas as mudanças relevantes do design system ficam registradas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/); versões seguem [SemVer](https://semver.org/lang/pt-BR/) conforme as regras de [`docs/versionamento.md`](docs/versionamento.md).

## [Não lançado]

_Nada ainda._

## [2.0.0] — 2026-12-14

Login e menu lateral no padrão do PMC² (build 0.2.0122) e padrão de Kanban do FINPEC On Demand.

### ⚠️ Mudanças incompatíveis
- **`Sidebar`: `variant` passou de `"dark"` para `"auto"` por padrão.** A cor do menu agora segue `theme` (branco no claro, `--side-app-dark` no escuro). Para manter o visual anterior, passe `variant="dark"`.
- **`Sidebar`: o rodapé mostra só a data** ("13 de dez. de 2026"), no fuso `America/Sao_Paulo`. Para exibir a hora, passe `showTime`.
- **`LoginScreen`: textos padrão trocados** — campo "E-mail de acesso" (antes "Usuário"), "Esqueci minha senha" (antes "Esqueci a senha"), "Entrar com Microsoft (SSO)". O `onSubmit` continua entregando `{ user, password }`, com o e-mail em `user`.
- **`LoginScreen`: layout** — painel com 35% da largura (mínimo 400px) em vez de 500px fixos; título menor; aba de notas com 42px.

### Adicionado
- `Sidebar`: `brandSub` (subtítulo da marca), `disabled` por item (grupo "Em desenvolvimento"), ícones em subitens, `showTime`, `timeZone`, `drawerOpen`/`onCloseDrawer` (gaveta de 284px até 760px dentro de `.fp-app`), data curta "13/12" no modo compacto.
- `LoginScreen`: mostrar/ocultar senha, `recoveryAvailable`/`recoveryUnavailableText`, `environment` (selo do ambiente), `theme`/`onToggleTheme`, `emailLabel`, layout em coluna única no celular.
- Tokens: `--side-app-dark`, `--sidebar-drawer-w`, `--nav-item-h`, `--nav-icon`, `--login-panel-min`, `--release-tab-w`, `--release-panel-max`, `--kanban-col-w`, `--kanban-col-collapsed`, `--kanban-bp`.
- `docs/kanban/`: padrão de Kanban web e da versão instalada (PWA), com o formato real do cartão do FOD, divisão de responsabilidades por sistema e roteiro de implementação. São referências estáticas; ainda não há componente de Kanban no bundle.
- `scripts/rebuild-bundle.ts`: recompila blocos de componentes no `_ds_bundle.js`.
- Controle de versão: `VERSION`, este `CHANGELOG.md`, `docs/versionamento.md` e `scripts/release.sh` (tag + release no GitHub).

### Alterado
- `Sidebar`: itens com 44px, rótulos de 13px e ícones de 20px; alinhamento 24/60 (principal) e 56/92 (subitens).
- `readme.md` e `*.prompt.md` de `LoginScreen` e `Sidebar` atualizados para o novo padrão.

### Mantido de propósito
- O código do release continua **só com o número da versão** (sem códigos de RE ou chamado), no menu e na tela de login.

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

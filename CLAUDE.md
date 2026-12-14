# Notas persistentes (FINPEC)
- Temas: apenas Claro e Escuro (sem "Sistema").
- Configurações (cadastros, criação de acessos, perfis etc.): sempre como subitens dentro de um item do menu lateral esquerdo (ex.: "Configurações"), nunca no rodapé.
- Item que aglutina vários subitens é sempre expansível/retrátil (Sidebar: `children`).
- Rodapé do menu lateral: toggle claro/escuro + data (sem hora) → avatar com iniciais, nome, perfil, Sair → código do release (só a versão).
- Subitens do menu lateral têm ícone próprio. A cor do menu segue o tema (branco no claro, #1D1814 no escuro); não há variantes de cor.
- Todas as telas de login seguem a estrutura de login documentada no readme.md ("Tela de Login"): painel escuro à esquerda + imagem full-bleed, login via SSO, E-mail de acesso + senha ou ambos, aba vertical "Release notes" expansível.
- Versionamento: toda mudança entra em `CHANGELOG.md` ([Não lançado]) e segue `docs/versionamento.md` (SemVer, tag vX.Y.Z, release no GitHub, `VERSION`).

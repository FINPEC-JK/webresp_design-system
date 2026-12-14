# Versionamento do design system

A versão atual está no arquivo [`VERSION`](../VERSION); o histórico, no [`CHANGELOG.md`](../CHANGELOG.md). Cada versão publicada tem uma tag `vX.Y.Z` e uma release no GitHub.

> Não confunda com o **código do release dos sistemas** (ex.: "0.2.0122" no rodapé do PMC²). Aquele é a versão de cada aplicação; este é a versão do design system que ela usa.

## Regra (SemVer aplicada a design system)

| Tipo | Quando | Exemplos |
|---|---|---|
| **MAJOR** (`X`.0.0) | Uma nova definição substitui a anterior: quem consome precisa mudar algo, ou a tela muda sem a pessoa pedir. O jeito antigo é removido, não mantido como opção | Remover/renomear componente, prop, classe `.fp-*` ou token; trocar o valor padrão de uma prop; mudar o significado de um token; mudar textos padrão de componentes |
| **MINOR** (x.`Y`.0) | Algo novo, que não altera o que já existe | Componente, prop opcional, token ou variante novos; nova documentação de padrão |
| **PATCH** (x.y.`Z`) | Correção sem mudar a API nem a intenção visual | Bug de layout, contraste, acessibilidade, erro de digitação, ajuste em docs |

Em dúvida entre dois níveis, use o maior.

## Como publicar uma versão

1. Trabalhe numa branch (`ds/<assunto>`). Cada mudança relevante entra em **`## [Não lançado]`** no `CHANGELOG.md`, na seção certa: *Novas definições (substituem as anteriores)*, *Adicionado*, *Alterado*, *Corrigido*, *Removido* e, quando houver remoção, *Para migrar*.
2. Se mexeu em componente, recompile o bundle:
   `bun scripts/rebuild-bundle.ts . components/<pasta>/<Componente>.jsx`
3. Abra um pull request para `main`. A descrição repete o trecho do changelog.
4. Ao aprovar, antes do merge:
   - defina o número pela tabela acima;
   - troque `[Não lançado]` por `[X.Y.Z] — AAAA-MM-DD`, abra uma nova seção `[Não lançado]` vazia e atualize os links de comparação no fim do arquivo;
   - grave o número em `VERSION`.
5. Faça o merge e, em `main` atualizada, crie a tag e a release:
   ```bash
   git checkout main && git pull
   scripts/release.sh X.Y.Z
   ```
   O script confere `VERSION` e o `CHANGELOG.md`, cria a tag anotada `vX.Y.Z`, envia a tag e publica a release com o trecho do changelog.
6. Atualize o design system publicado no Claude (bundle, previews e README) e registre a versão na seção **Versões** do README de lá.

## Como os sistemas consomem

- Fixe uma versão: use a tag (`…/webresp_design-system/vX.Y.Z/…` ou `git submodule` apontando para a tag), nunca `main`.
- Ao subir de MAJOR, leia *Novas definições*, *Removido* e *Para migrar* do changelog antes. Ex.: na 2.0.0, remover `variant` e `showTime` do `Sidebar` e `emailLabel` do `LoginScreen` (veja *Para migrar*).
- Cada sistema registra no próprio changelog a versão do design system que usa.

## Tags

| Tag | Commit | Data | Comando |
|---|---|---|---|
| `v1.0.0` | `626535a` | 2026-09-04 | `scripts/release.sh 1.0.0 626535a` |
| `v1.1.0` | `6973a31` | 2026-10-29 | `scripts/release.sh 1.1.0 6973a31` |
| `v2.0.0` | merge do PR #1 | 2026-12-14 | `scripts/release.sh 2.0.0` (em `main`, depois do merge) |

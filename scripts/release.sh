#!/usr/bin/env bash
# Cria a tag anotada e a release no GitHub de uma versão do design system.
# Uso:
#   scripts/release.sh 2.0.0            # tag no HEAD de main (depois do merge)
#   scripts/release.sh 1.1.0 6973a31    # tag num commit específico
# Requer: git com permissão de push e GitHub CLI (gh) autenticado.
set -euo pipefail
v="${1:?informe a versão, ex.: 2.0.0}"
ref="${2:-HEAD}"
cd "$(git rev-parse --show-toplevel)"

grep -q "^## \[$v\]" CHANGELOG.md || { echo "CHANGELOG.md não tem a seção [$v]"; exit 1; }
if [ "$ref" = "HEAD" ]; then
  [ "$(git rev-parse --abbrev-ref HEAD)" = "main" ] || { echo "Rode a partir de main (ou informe o commit)"; exit 1; }
  [ "$(tr -d '[:space:]' < VERSION)" = "$v" ] || { echo "VERSION não é $v"; exit 1; }
fi

# Notas: o trecho do CHANGELOG entre "## [v]" e a próxima seção
notes="$(awk -v v="$v" '
  $0 ~ "^## \\[" v "\\]" {on=1; next}
  on && /^## \[/ {exit}
  on && /^\[[^]]+\]: / {exit}
  on {print}' CHANGELOG.md)"

git tag -a "v$v" "$ref" -m "FINPEC Design System v$v"
git push origin "v$v"
gh release create "v$v" --title "v$v" --notes "$notes" --verify-tag
echo "Publicada v$v"

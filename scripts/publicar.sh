#!/usr/bin/env bash
# Compila y sube out/ a la rama gh-pages, que solo tiene el sitio ya armado.
set -euo pipefail
cd "$(dirname "$0")/.."
MSYS_NO_PATHCONV=1 NEXT_PUBLIC_BASE_PATH=/valentin-stefan npm run build
export GIT_INDEX_FILE="$PWD/.git/indice-pages"
rm -f "$GIT_INDEX_FILE"
(cd out && git --git-dir=../.git --work-tree=. add -A -f .)
commit=$(git commit-tree "$(git write-tree)" -m "Publicar $(git rev-parse --short HEAD)")
rm -f "$GIT_INDEX_FILE"
git push --force origin "$commit:refs/heads/gh-pages"

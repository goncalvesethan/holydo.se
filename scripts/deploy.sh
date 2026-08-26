#!/usr/bin/env bash
#
# Déploiement HolyDose : récupère la branche, reconstruit l'image, redémarre.
# Usage : ./scripts/deploy.sh [branche]
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."
ROOT="$(pwd)"

BRANCH="${1:-${DEPLOY_BRANCH:-master}}"

log() { printf '\n\033[1;33m▶ %s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31m✖ %s\033[0m\n' "$*" >&2; exit 1; }

command -v git >/dev/null || die "git est introuvable."
docker compose version >/dev/null 2>&1 || die "docker compose est introuvable."
[ -f "$ROOT/.env" ] || die ".env manquant. Copier .env.example et renseigner CLOUDFLARE_TUNNEL_TOKEN."
grep -q '^CLOUDFLARE_TUNNEL_TOKEN=.\+' "$ROOT/.env" || die "CLOUDFLARE_TUNNEL_TOKEN est vide dans .env."

# Un déploiement ne doit jamais écraser du travail non commité sur le serveur.
[ -z "$(git status --porcelain)" ] || die "Arbre de travail sale. Committer ou nettoyer avant de déployer."

log "Récupération de origin/$BRANCH"
git fetch --prune origin
git checkout "$BRANCH"
git pull --ff-only origin "$BRANCH"
echo "HEAD → $(git log --oneline -1)"

log "Construction de l'image (npm ci + next build dans Docker)"
docker compose build --pull holydose

log "Redémarrage des services"
docker compose up -d --remove-orphans --wait

log "Nettoyage des images orphelines"
docker image prune -f >/dev/null

log "État des services"
docker compose ps
echo
echo "En ligne : https://holydose.goncalvesethan.fr"

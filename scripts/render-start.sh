#!/usr/bin/env bash
# Sobe a API e o worker no mesmo serviço do Render (plano gratuito, ver render.yaml).
# Se um dos dois cair, o script sai com erro e o Render reinicia o serviço inteiro.
set -u

node apps/worker/dist/main.js &
worker=$!
node apps/api/dist/main.js &
api=$!

# O Render manda SIGTERM no deploy: repassa aos dois, que encerram com calma.
trap 'kill -TERM "$api" "$worker" 2>/dev/null; wait' TERM INT

wait -n "$api" "$worker"
status=$?
kill -TERM "$api" "$worker" 2>/dev/null
wait
exit "$status"

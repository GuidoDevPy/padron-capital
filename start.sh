#!/bin/bash
# Padrón Electoral - Capital
# Requiere Node.js 22+
PORT=${PORT:-4321}
HOST=${HOST:-0.0.0.0}
echo "🗳️  Iniciando Padrón Electoral en http://$HOST:$PORT"
HOST=$HOST PORT=$PORT node dist/server/entry.mjs

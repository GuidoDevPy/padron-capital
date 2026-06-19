# Padrón Electoral – Capital

Web app de consulta del padrón electoral del Departamento Capital (453,556 electores).

## Requisitos
- Node.js 22 o superior

## Iniciar
```bash
./start.sh
# o manualmente:
PORT=4321 node dist/server/entry.mjs
```

Luego abrir: http://localhost:4321

## Funciones
- Búsqueda por nombre/apellido (con debounce de 280ms)
- Búsqueda exacta por cédula
- Resultados instantáneos desde SQLite local
- Diseño responsive para móviles

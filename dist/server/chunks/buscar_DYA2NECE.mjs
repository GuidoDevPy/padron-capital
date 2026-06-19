import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const __dirname$1 = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname$1, "../../../../padron.db");
let db = null;
function getDb() {
  if (!db) {
    db = new DatabaseSync(DB_PATH);
  }
  return db;
}
const GET = async ({ url }) => {
  const q = url.searchParams.get("q")?.trim() ?? "";
  const tipo = url.searchParams.get("tipo") ?? "nombre";
  if (!q || q.length < 2) {
    return new Response(JSON.stringify({ resultados: [], total: 0 }), {
      headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const database = getDb();
    let resultados;
    if (tipo === "cedula") {
      const stmt = database.prepare(
        "SELECT cedula, nombre, departamento, distrito, local FROM padron WHERE cedula = ? LIMIT 50"
      );
      resultados = stmt.all(q);
    } else {
      const search = q.toUpperCase().split(/\s+/).join("%");
      const stmt = database.prepare(
        `SELECT cedula, nombre, departamento, distrito, local 
         FROM padron 
         WHERE nombre LIKE ? 
         LIMIT 50`
      );
      resultados = stmt.all(`%${search}%`);
    }
    return new Response(JSON.stringify({ resultados, total: resultados.length }), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Error en la búsqueda" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

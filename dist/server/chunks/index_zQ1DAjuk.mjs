import { c as createComponent } from './astro-component_BGzLJC0g.mjs';
import 'piccolore';
import { i as createRenderInstruction, j as renderHead, r as renderTemplate } from './server_B6PQ8yiO.mjs';
import 'clsx';

async function renderScript(result, id) {
  const inlined = result.inlinedScripts.get(id);
  let content = "";
  if (inlined != null) {
    if (inlined) {
      content = `<script type="module">${inlined}</script>`;
    }
  } else {
    const resolved = await result.resolve(id);
    content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"></script>`;
  }
  return createRenderInstruction({ type: "script", id, content });
}

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="es" data-astro-cid-j7pv25f6> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Padrón Electoral – Capital</title><meta name="description" content="Consulta del Padrón Electoral del Departamento Capital">${renderHead()}</head> <body data-astro-cid-j7pv25f6> <header data-astro-cid-j7pv25f6> <div class="logo" data-astro-cid-j7pv25f6> <div class="logo-icon" data-astro-cid-j7pv25f6>🗳️</div> <h1 data-astro-cid-j7pv25f6>Padrón Electoral</h1> </div> <p class="subtitle" data-astro-cid-j7pv25f6>Departamento Capital · 453,556 electores</p> </header> <main data-astro-cid-j7pv25f6> <div class="search-card" data-astro-cid-j7pv25f6> <div class="tipo-tabs" data-astro-cid-j7pv25f6> <button class="tab-btn active" data-tipo="nombre" id="tab-nombre" data-astro-cid-j7pv25f6>👤 Nombre</button> <button class="tab-btn" data-tipo="cedula" id="tab-cedula" data-astro-cid-j7pv25f6>🪪 Cédula</button> </div> <div class="input-wrap" data-astro-cid-j7pv25f6> <span class="search-icon" data-astro-cid-j7pv25f6> <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" data-astro-cid-j7pv25f6> <circle cx="11" cy="11" r="8" data-astro-cid-j7pv25f6></circle><path d="m21 21-4.35-4.35" data-astro-cid-j7pv25f6></path> </svg> </span> <input type="search" id="busqueda" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="Buscar por nombre..." data-astro-cid-j7pv25f6> <button class="clear-btn" id="clear-btn" aria-label="Limpiar" data-astro-cid-j7pv25f6>✕</button> </div> <p class="hint" id="hint" data-astro-cid-j7pv25f6>Escribí al menos 2 letras para buscar</p> </div> <div id="status" data-astro-cid-j7pv25f6></div> <div id="resultados" data-astro-cid-j7pv25f6></div> </main> <footer data-astro-cid-j7pv25f6>Padrón Electoral – Capital · Consulta pública</footer> ${renderScript($$result, "/home/claude/padron-app/src/pages/index.astro?astro&type=script&index=0&lang.ts")} </body> </html>`;
}, "/home/claude/padron-app/src/pages/index.astro", void 0);

const $$file = "/home/claude/padron-app/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

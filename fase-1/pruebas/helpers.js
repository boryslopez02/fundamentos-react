import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const RAIZ_FASE = fileURLToPath(new URL("../", import.meta.url));
const RAIZ_REPO = fileURLToPath(new URL("../../", import.meta.url));

export const CLAVE_TAREAS = "fase1.tareas.v1";
export const CLAVE_MEJOR_EXAMEN = "fase1.examen.mejor.v1";

export function rutaFase(...partes) {
  return resolve(RAIZ_FASE, ...partes);
}

export function leerFase(...partes) {
  return readFileSync(rutaFase(...partes), "utf8");
}

export function leerRaiz(...partes) {
  return readFileSync(resolve(RAIZ_REPO, ...partes), "utf8");
}

export function crearDom(html, url = "http://localhost/") {
  return new JSDOM(html, {
    url,
    runScripts: "outside-only",
    pretendToBeVisual: true,
  });
}

export function cargarPagina(...partes) {
  const ruta = partes.join("/");
  return crearDom(leerFase(...partes), `http://localhost/${ruta}`);
}

/** Carga el examen completo (HTML + banco + lógica) en jsdom. */
export function montarExamen(t) {
  const dom = crearDom(
    leerFase("teoria", "examen.html"),
    "http://localhost/fase-1/teoria/examen.html",
  );
  const { window } = dom;

  window.scrollTo = () => {};
  window.confirm = () => true;
  window.setInterval = () => 1;
  window.clearInterval = () => {};
  window.localStorage.clear();

  window.eval(leerFase("teoria", "preguntas.js"));
  window.eval(leerFase("teoria", "examen.js"));

  if (t) t.after(() => window.close());
  return dom;
}

/** Carga el laboratorio DOM y ejecuta app.js como script clásico. */
export function montarApp(t, { almacenamiento } = {}) {
  const dom = crearDom(
    leerFase("practica", "04-dom", "index.html"),
    "http://localhost/fase-1/practica/04-dom/",
  );
  const { window } = dom;

  window.scrollTo = () => {};
  window.confirm = () => true;
  window.localStorage.clear();

  if (almacenamiento !== undefined) {
    window.localStorage.setItem(CLAVE_TAREAS, almacenamiento);
  }

  if (!window.crypto.randomUUID) {
    Object.defineProperty(window.crypto, "randomUUID", {
      configurable: true,
      value: () => `test-${Math.random().toString(36).slice(2)}`,
    });
  }
  if (!window.structuredClone) {
    window.structuredClone = (valor) => structuredClone(valor);
  }

  window.eval(leerFase("practica", "04-dom", "app.js"));

  if (t) t.after(() => window.close());
  return dom;
}

export function agregarTarea(dom, texto) {
  const { document, Event } = dom.window;
  const input = document.querySelector("#nueva-tarea");
  const formulario = document.querySelector("#formulario");

  input.value = texto;
  formulario.dispatchEvent(
    new Event("submit", { bubbles: true, cancelable: true }),
  );
}

export function textosTareas(dom) {
  return Array.from(dom.window.document.querySelectorAll(".tarea .tarea-texto")).map(
    (nodo) => nodo.textContent,
  );
}

export function tareaPorTexto(dom, texto) {
  return (
    Array.from(dom.window.document.querySelectorAll(".tarea")).find(
      (nodo) => nodo.querySelector(".tarea-texto")?.textContent === texto,
    ) ?? null
  );
}

export function limpiarComentariosCss(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

export function bloqueCss(css, selector) {
  const escapado = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const coincidencia = css.match(new RegExp(`${escapado}\\s*\\{([^}]*)\\}`));
  return coincidencia ? coincidencia[1] : "";
}

/**
 * Laboratorio 04 — Lista de tareas con DOM
 *
 * Completa los TODO en orden. No uses innerHTML con texto del usuario.
 *
 * Ciclo mental:
 *   1. Un evento modifica el estado.
 *   2. Guardas el estado (opcional).
 *   3. Vuelves a pintar desde el estado.
 */

const CLAVE = "fase1.tareas.v1";

const estado = {
  tareas: [],
  filtro: "todas", // "todas" | "activas" | "completadas"
};

/* ─────────────── Referencias al DOM ─────────────── */

const formulario = document.querySelector("#formulario");
const entrada = document.querySelector("#nueva-tarea");
const lista = document.querySelector("#lista");
const contador = document.querySelector("#contador");
const vacio = document.querySelector("#vacio");
const anuncio = document.querySelector("#anuncio");
const limpiar = document.querySelector("#limpiar");
const botonesFiltro = document.querySelectorAll("[data-filtro]");

/* ─────────────── Utilidades ─────────────── */

function nuevoId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function anunciar(mensaje) {
  // TODO 1: escribe el mensaje en la región aria-live #anuncio.
}

/* ─────────────── Persistencia ─────────────── */

function cargarTareas() {
  // TODO 2:
  // - Lee localStorage con la CLAVE.
  // - Si es null (primera visita), carga 3 tareas de ejemplo y guarda.
  // - Si existe, parsea con try/catch y valida que sea un array de objetos
  //   con id (string), texto (string) y completada (boolean).
  // - Si los datos son inválidos, empieza con [] y no revientes.
  // - Si el array está vacío, respétalo: el usuario borró todo.
}

function guardarTareas() {
  // TODO 3: guarda estado.tareas en localStorage como JSON, con try/catch.
}

/* ─────────────── Lógica de estado ─────────────── */

function tareasVisibles() {
  // TODO 4: devuelve una copia filtrada según estado.filtro.
  // - todas: todas
  // - activas: !completada
  // - completadas: completada
}

function agregarTarea(texto) {
  // TODO 5:
  // - trim(); si queda vacío, anuncia el error, enfoca el input y retorna.
  // - si supera 80 caracteres, recorta o rechaza (documenta la decisión).
  // - crea { id: nuevoId(), texto, completada: false }.
  // - añádelo a estado.tareas.
  // - guarda, renderiza, limpia el input, enfoca y anuncia.
}

function alternarTarea(id, completada) {
  // TODO 6: encuentra la tarea por id, actualiza completada,
  // guarda, renderiza y anuncia el cambio.
}

function eliminarTarea(id) {
  // TODO 7: elimina la tarea por id, guarda, renderiza y anuncia.
}

function limpiarCompletadas() {
  // TODO 8: quita las completadas, guarda, renderiza y anuncia cuántas quitó.
  // Si no había ninguna, no hagas nada (o anuncia que no hay).
}

function cambiarFiltro(filtro) {
  // TODO 9: actualiza estado.filtro y renderiza.
}

/* ─────────────── Render ─────────────── */

function crearElementoTarea(tarea) {
  // TODO 10: crea un <li class="tarea"> con:
  //   - checkbox (input type="checkbox") dentro de un <label class="tarea-check">
  //   - span.tarea-texto con el texto (textContent, nunca innerHTML)
  //   - botón.eliminar con aria-label que incluya el texto de la tarea
  //   - dataset.id en el <li> o en los controles para identificarla
  //   - clase "completada" en el <li> si corresponde
  // Devuelve el <li> listo para insertar.
}

function render() {
  // TODO 11:
  // - Vacía la lista con replaceChildren().
  // - Crea e inserta un <li> por cada tarea visible.
  // - Actualiza el contador: "1 pendiente" / "N pendientes".
  // - Muestra u oculta #vacio según haya tareas visibles.
  // - Cambia el texto de #vacio según el filtro.
  // - Actualiza aria-pressed de los botones de filtro.
  // - Deshabilita #limpiar si no hay completadas.
}

/* ─────────────── Eventos ─────────────── */

// TODO 12: submit del formulario → agregarTarea(entrada.value).
// Recuerda preventDefault().

// TODO 13: delegación en #lista para el evento "change":
// si el target es un checkbox, alterna su tarea.

// TODO 14: delegación en #lista para el evento "click":
// si el target es el botón .eliminar, elimina su tarea.

// TODO 15: click en cada botón de filtro → cambiarFiltro(dataset.filtro).

// TODO 16: click en #limpiar → limpiarCompletadas().

/* ─────────────── Arranque ─────────────── */

// TODO 17: cargarTareas(); render(); y enfocar el input si procede.

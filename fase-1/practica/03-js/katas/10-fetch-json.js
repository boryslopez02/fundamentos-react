/**
 * Kata 10 — fetchJSON
 *
 * Petición HTTP con fetch que devuelve el JSON parseado.
 *
 * - Llama a `fetch(url, opciones)`.
 * - Si `respuesta.ok` es false, lanza un Error con el mensaje `HTTP <status>`.
 * - Si todo va bien, devuelve el resultado de `respuesta.json()`.
 * - Los errores de red deben propagarse tal cual.
 *
 * Ejemplo:
 *   const usuario = await fetchJSON("/api/usuarios/1");
 *
 * Recuerda: fetch NO rechaza en 404 o 500; hay que comprobar `ok`.
 */
export async function fetchJSON(url, opciones) {
  throw new Error("TODO: implementa fetchJSON");
}

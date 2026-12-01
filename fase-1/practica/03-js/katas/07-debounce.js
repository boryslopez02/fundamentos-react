/**
 * Kata 07 — debounce
 *
 * Devuelve una función que retrasa la ejecución de `fn` hasta que pasen
 * `espera` milisegundos desde la última llamada. Si se vuelve a llamar antes,
 * se cancela el temporizador anterior y se empieza de nuevo.
 *
 * Solo se ejecuta la última llamada, con sus argumentos. Debe conservar `this`.
 *
 * Ejemplo:
 *   const guardar = debounce((texto) => console.log(texto), 300);
 *   guardar("a");
 *   guardar("b");
 *   guardar("c");
 *   // tras 300 ms sin llamadas: imprime "c" una sola vez
 */
export function debounce(fn, espera) {
  throw new Error("TODO: implementa debounce");
}

/**
 * Kata 08 — promiseAllLimit
 *
 * Ejecuta un array de tareas asíncronas con un límite de concurrencia.
 *
 * - `tareas`: array de funciones que devuelven una promesa (thunks). No son
 *   promesas ya creadas: la función se invoca cuando toca lanzar la tarea.
 * - `limite`: número entero >= 1. Si es menor que 1, lanza RangeError.
 *
 * Devuelve una promesa que resuelve con un array de resultados en el MISMO
 * orden que `tareas`, aunque terminen en otro orden. Si una tarea rechaza,
 * la promesa devuelta rechaza con ese error.
 *
 * Ejemplo:
 *   const tareas = [
 *     () => fetch("/a").then(r => r.json()),
 *     () => fetch("/b").then(r => r.json()),
 *   ];
 *   const datos = await promiseAllLimit(tareas, 2);
 *
 * Pista: lanza tareas hasta llegar al límite; cuando una termina, lanza la
 * siguiente. Usa un índice propio para no perder el orden.
 */
export function promiseAllLimit(tareas, limite) {
  throw new Error("TODO: implementa promiseAllLimit");
}

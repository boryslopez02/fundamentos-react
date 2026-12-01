/**
 * Kata 06 — unaVez
 *
 * Envuelve una función para que solo se ejecute la primera vez que se llama.
 * Las llamadas posteriores devuelven el resultado de la primera ejecución,
 * sin volver a invocar la función original.
 *
 * Debe conservar el `this` y los argumentos de la primera llamada.
 *
 * Ejemplo:
 *   let llamadas = 0;
 *   const inicializar = unaVez((x) => { llamadas++; return x * 2; });
 *   inicializar(2);   // 4
 *   inicializar(10);  // 4
 *   llamadas;         // 1
 */
export function unaVez(fn) {
  throw new Error("TODO: implementa unaVez");
}

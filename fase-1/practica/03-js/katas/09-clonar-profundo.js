/**
 * Kata 09 — clonarProfundo
 *
 * Devuelve una copia profunda de `valor`:
 *   - Los primitivos se devuelven tal cual.
 *   - Los arrays y objetos planos se copian recursivamente.
 *   - Las fechas se copian como una nueva instancia de Date.
 *   - Los ciclos (un objeto que se referencia a sí mismo) no deben provocar
 *     recursión infinita: el clon debe apuntar a sí mismo.
 *
 * No debe compartir referencias internas con el original.
 * Prohibido structuredClone durante el aprendizaje: implementa la recursión.
 *
 * Ejemplo:
 *   const original = { a: 1, b: { c: 2 } };
 *   const copia = clonarProfundo(original);
 *   copia.b.c = 99;
 *   original.b.c; // 2
 */
export function clonarProfundo(valor) {
  throw new Error("TODO: implementa clonarProfundo");
}

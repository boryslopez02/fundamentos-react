/**
 * Kata 04 — aplanar
 *
 * Aplana un array hasta la profundidad indicada. Por defecto, profundidad 1.
 * Con Infinity aplana todos los niveles. No debe modificar el array original.
 *
 * Ejemplos:
 *   const original = [1, [2, [3, [4]]]];
 *   aplanar(original)          → [1, 2, [3, [4]]]
 *   aplanar(original, 2)       → [1, 2, 3, [4]]
 *   aplanar(original, Infinity)→ [1, 2, 3, 4]
 *   aplanar(original, 0)       → [1, [2, [3, [4]]]]  (copia superficial)
 *
 * Prohibido Array.prototype.flat durante el aprendizaje: implementa la recursión.
 */
export function aplanar(array, profundidad = 1) {
  throw new Error("TODO: implementa aplanar");
}

import test from "node:test";
import assert from "node:assert/strict";
import { aplanar } from "./04-aplanar.js";

const original = [1, [2, [3, [4]]]];

test("aplana un nivel por defecto", () => {
  assert.deepEqual(aplanar(original), [1, 2, [3, [4]]]);
});

test("respeta la profundidad indicada", () => {
  assert.deepEqual(aplanar(original, 2), [1, 2, 3, [4]]);
  assert.deepEqual(aplanar(original, 3), [1, 2, 3, 4]);
  assert.deepEqual(aplanar(original, 0), [1, [2, [3, [4]]]]);
});

test("Infinity aplana todos los niveles", () => {
  assert.deepEqual(aplanar(original, Infinity), [1, 2, 3, 4]);
});

test("funciona con arrays vacíos y sin arrays anidados", () => {
  assert.deepEqual(aplanar([]), []);
  assert.deepEqual(aplanar([1, 2, 3]), [1, 2, 3]);
});

test("no modifica el array original", () => {
  const copia = JSON.parse(JSON.stringify(original));
  aplanar(original, Infinity);
  assert.deepEqual(original, copia);
});

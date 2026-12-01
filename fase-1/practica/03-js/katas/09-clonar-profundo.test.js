import test from "node:test";
import assert from "node:assert/strict";
import { clonarProfundo } from "./09-clonar-profundo.js";

test("devuelve primitivos y null sin cambios", () => {
  assert.equal(clonarProfundo(5), 5);
  assert.equal(clonarProfundo("texto"), "texto");
  assert.equal(clonarProfundo(true), true);
  assert.equal(clonarProfundo(null), null);
  assert.equal(clonarProfundo(undefined), undefined);
});

test("clona arrays y objetos anidados sin compartir referencias", () => {
  const original = { a: 1, b: [1, 2, { c: 3 }] };
  const copia = clonarProfundo(original);

  assert.notStrictEqual(copia, original);
  assert.notStrictEqual(copia.b, original.b);
  assert.notStrictEqual(copia.b[2], original.b[2]);
  assert.deepEqual(copia, original);

  copia.b[2].c = 99;
  assert.equal(original.b[2].c, 3);
});

test("clona fechas", () => {
  const original = { fecha: new Date("2024-01-15T12:00:00Z") };
  const copia = clonarProfundo(original);

  assert.ok(copia.fecha instanceof Date);
  assert.notStrictEqual(copia.fecha, original.fecha);
  assert.equal(copia.fecha.getTime(), original.fecha.getTime());
});

test("mantiene los ciclos sin recursión infinita", () => {
  const original = { nombre: "ciclo" };
  original.self = original;

  const copia = clonarProfundo(original);

  assert.notStrictEqual(copia, original);
  assert.equal(copia.nombre, "ciclo");
  assert.strictEqual(copia.self, copia);
});

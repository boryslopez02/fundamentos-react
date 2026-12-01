import test from "node:test";
import assert from "node:assert/strict";
import { sumarHasta } from "./01-sumar-hasta.js";

test("suma los enteros de 1 a n", () => {
  assert.equal(sumarHasta(1), 1);
  assert.equal(sumarHasta(2), 3);
  assert.equal(sumarHasta(5), 15);
  assert.equal(sumarHasta(100), 5050);
});

test("devuelve 0 para cero o negativos", () => {
  assert.equal(sumarHasta(0), 0);
  assert.equal(sumarHasta(-1), 0);
  assert.equal(sumarHasta(-100), 0);
});

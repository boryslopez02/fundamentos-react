import test from "node:test";
import assert from "node:assert/strict";
import { agruparPor } from "./03-agrupar-por.js";

test("agrupa números por paridad", () => {
  assert.deepEqual(
    agruparPor([1, 2, 3, 4, 5], (n) => (n % 2 === 0 ? "par" : "impar")),
    { impar: [1, 3, 5], par: [2, 4] },
  );
});

test("agrupa strings por longitud y conserva el orden", () => {
  assert.deepEqual(
    agruparPor(["sol", "luna", "mar", "cielo"], (palabra) => palabra.length),
    { 3: ["sol", "mar"], 4: ["luna"], 5: ["cielo"] },
  );
});

test("devuelve un objeto vacío con un array vacío", () => {
  assert.deepEqual(agruparPor([], () => "x"), {});
});

test("no modifica el array original", () => {
  const original = [1, 2, 3];
  const copia = [...original];
  agruparPor(original, (n) => (n > 1 ? "grande" : "pequeno"));
  assert.deepEqual(original, copia);
});

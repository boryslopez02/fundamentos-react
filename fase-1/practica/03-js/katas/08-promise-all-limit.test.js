import test from "node:test";
import assert from "node:assert/strict";
import { promiseAllLimit } from "./08-promise-all-limit.js";

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test("devuelve los resultados en el orden original", async () => {
  const crear = (valor, ms) => async () => {
    await esperar(ms);
    return valor;
  };

  const tareas = [crear(1, 30), crear(2, 5), crear(3, 15)];

  assert.deepEqual(await promiseAllLimit(tareas, 2), [1, 2, 3]);
});

test("no supera el límite de concurrencia y lo aprovecha", async () => {
  let activas = 0;
  let maximo = 0;

  const crear = (valor, ms) => async () => {
    activas += 1;
    maximo = Math.max(maximo, activas);
    await esperar(ms);
    activas -= 1;
    return valor;
  };

  const tareas = [
    crear(1, 25),
    crear(2, 10),
    crear(3, 20),
    crear(4, 5),
    crear(5, 15),
  ];

  const resultados = await promiseAllLimit(tareas, 2);

  assert.deepEqual(resultados, [1, 2, 3, 4, 5]);
  assert.equal(maximo, 2, "debe lanzar dos tareas a la vez, ni más ni menos");
});

test("resuelve un array vacío", async () => {
  assert.deepEqual(await promiseAllLimit([], 3), []);
});

test("lanza RangeError si el límite no es válido", () => {
  assert.throws(() => promiseAllLimit([], 0), RangeError);
  assert.throws(() => promiseAllLimit([], -1), RangeError);
  assert.throws(() => promiseAllLimit([], 1.5), RangeError);
});

test("rechaza si una tarea rechaza", async () => {
  const tareas = [
    async () => 1,
    async () => {
      throw new Error("boom");
    },
    async () => 3,
  ];

  await assert.rejects(() => promiseAllLimit(tareas, 2), /boom/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { unaVez } from "./06-una-vez.js";

test("solo ejecuta la función la primera vez", () => {
  let llamadas = 0;
  const inicializar = unaVez((x) => {
    llamadas += 1;
    return x * 2;
  });

  assert.equal(inicializar(2), 4);
  assert.equal(inicializar(10), 4);
  assert.equal(inicializar(100), 4);
  assert.equal(llamadas, 1);
});

test("conserva los argumentos de la primera llamada", () => {
  const saludar = unaVez((nombre) => `Hola, ${nombre}`);
  assert.equal(saludar("Ana"), "Hola, Ana");
  assert.equal(saludar("Luis"), "Hola, Ana");
});

test("conserva el this de la primera llamada", () => {
  const objeto = {
    base: 10,
    calcular: unaVez(function (extra) {
      return this.base + extra;
    }),
  };

  assert.equal(objeto.calcular(5), 15);
  assert.equal(objeto.calcular(50), 15);
});

test("devuelve undefined correctamente si la función no retorna nada", () => {
  let llamadas = 0;
  const ejecutar = unaVez(() => {
    llamadas += 1;
  });

  assert.equal(ejecutar(), undefined);
  assert.equal(ejecutar(), undefined);
  assert.equal(llamadas, 1);
});

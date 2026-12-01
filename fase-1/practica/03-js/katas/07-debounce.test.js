import test from "node:test";
import assert from "node:assert/strict";
import { debounce } from "./07-debounce.js";

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test("agrupa varias llamadas rápidas en una sola", async () => {
  const llamadas = [];
  const registrar = debounce((valor) => llamadas.push(valor), 30);

  registrar(1);
  registrar(2);
  registrar(3);

  assert.deepEqual(llamadas, [], "no debe ejecutarse antes de tiempo");
  await esperar(90);
  assert.deepEqual(llamadas, [3], "solo la última llamada y una sola vez");
});

test("ejecuta llamadas separadas por más tiempo que la espera", async () => {
  const llamadas = [];
  const registrar = debounce((valor) => llamadas.push(valor), 25);

  registrar("a");
  await esperar(70);
  registrar("b");
  await esperar(70);

  assert.deepEqual(llamadas, ["a", "b"]);
});

test("conserva el this de la llamada", async () => {
  const objeto = {
    valor: 7,
    registrar: debounce(function () {
      this.resultado = this.valor;
    }, 20),
  };

  objeto.registrar();
  await esperar(70);

  assert.equal(objeto.resultado, 7);
});

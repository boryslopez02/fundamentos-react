import test from "node:test";
import assert from "node:assert/strict";
import { crearContador } from "./05-crear-contador.js";

test("empieza en 0 por defecto", () => {
  const contador = crearContador();
  assert.equal(contador.valor(), 0);
});

test("incrementa, decrementa y devuelve el valor actual", () => {
  const contador = crearContador();
  assert.equal(contador.incrementar(), 1);
  assert.equal(contador.incrementar(), 2);
  assert.equal(contador.decrementar(), 1);
  assert.equal(contador.valor(), 1);
});

test("acepta un valor inicial", () => {
  const contador = crearContador(10);
  assert.equal(contador.valor(), 10);
  assert.equal(contador.decrementar(), 9);
});

test("cada contador tiene su propio estado", () => {
  const a = crearContador();
  const b = crearContador();
  a.incrementar();
  a.incrementar();
  assert.equal(a.valor(), 2);
  assert.equal(b.valor(), 0);
});

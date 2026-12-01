import test from "node:test";
import assert from "node:assert/strict";
import { esPalindromo } from "./02-es-palindromo.js";

test("reconoce palíndromos sencillos", () => {
  assert.equal(esPalindromo("Ana"), true);
  assert.equal(esPalindromo("oso"), true);
  assert.equal(esPalindromo("12321"), true);
});

test("ignora espacios, mayúsculas, tildes y puntuación", () => {
  assert.equal(esPalindromo("A man, a plan, a canal: Panama"), true);
  assert.equal(esPalindromo("¡Dábale arroz a la zorra el abad!"), true);
  assert.equal(esPalindromo("  AnitA lava la tinA  "), true);
});

test("detecta textos que no son palíndromos", () => {
  assert.equal(esPalindromo("React"), false);
  assert.equal(esPalindromo("A1b2"), false);
  assert.equal(esPalindromo("hola mundo"), false);
});

test("un texto vacío o sin letras es palíndromo", () => {
  assert.equal(esPalindromo(""), true);
  assert.equal(esPalindromo("   "), true);
  assert.equal(esPalindromo("¿¡!?"), true);
});

import test from "node:test";
import assert from "node:assert/strict";
import { fetchJSON } from "./10-fetch-json.js";

function conFetchFalso(fetchFalso, fn) {
  return async (t) => {
    const original = globalThis.fetch;
    globalThis.fetch = fetchFalso;
    t.after(() => {
      globalThis.fetch = original;
    });
    await fn();
  };
}

test(
  "devuelve el JSON y pasa url y opciones a fetch",
  conFetchFalso(
    async (url, opciones) => {
      globalThis.__llamada = { url, opciones };
      return {
        ok: true,
        status: 200,
        json: async () => ({ id: 1, nombre: "Ana" }),
      };
    },
    async () => {
      const opciones = { headers: { Accept: "application/json" } };
      const datos = await fetchJSON("/api/usuario", opciones);

      assert.deepEqual(datos, { id: 1, nombre: "Ana" });
      assert.equal(globalThis.__llamada.url, "/api/usuario");
      assert.deepEqual(globalThis.__llamada.opciones, opciones);
      delete globalThis.__llamada;
    },
  ),
);

test(
  "lanza un error con el status cuando la respuesta no es ok",
  conFetchFalso(
    async () => ({
      ok: false,
      status: 404,
      json: async () => ({}),
    }),
    async () => {
      await assert.rejects(() => fetchJSON("/api/no-existe"), /HTTP 404/);
    },
  ),
);

test(
  "propaga los errores de red",
  conFetchFalso(
    async () => {
      throw new TypeError("Failed to fetch");
    },
    async () => {
      await assert.rejects(() => fetchJSON("/api/usuario"), TypeError);
    },
  ),
);

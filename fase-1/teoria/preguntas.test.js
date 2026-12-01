import test from "node:test";
import assert from "node:assert/strict";

const AREAS = ["HTML", "CSS", "JS"];
const CANTIDAD_POR_AREA = { HTML: 12, CSS: 14, JS: 18 };
const TOTAL = 44;

let bancoCache;

async function cargarBanco() {
  if (bancoCache) return bancoCache;

  const anterior = globalThis.window;
  globalThis.window = {};
  try {
    await import(new URL("./preguntas.js?prueba-banco", import.meta.url));
    bancoCache = globalThis.window.BANCO_PREGUNTAS;
    return bancoCache;
  } finally {
    globalThis.window = anterior;
  }
}

test("el banco tiene 44 preguntas repartidas en 12 HTML, 14 CSS y 18 JS", async () => {
  const banco = await cargarBanco();
  assert.ok(Array.isArray(banco), "BANCO_PREGUNTAS debe ser un array");
  assert.equal(banco.length, TOTAL);

  const porArea = Object.fromEntries(AREAS.map((area) => [area, 0]));
  banco.forEach((pregunta) => {
    porArea[pregunta.area] += 1;
  });

  assert.deepEqual(porArea, CANTIDAD_POR_AREA);
});

test("los ids son únicos y siguen el formato html-01, css-01, js-01…", async () => {
  const banco = await cargarBanco();
  const ids = banco.map((pregunta) => pregunta.id);
  assert.equal(new Set(ids).size, ids.length, "hay ids duplicados");

  ids.forEach((id) => {
    assert.match(id, /^(html|css|js)-\d{2}$/);
  });
});

test("cada pregunta tiene área válida, nivel válido y enunciado", async () => {
  const banco = await cargarBanco();
  const niveles = new Set(["base", "medio", "avanzado"]);

  banco.forEach((pregunta) => {
    assert.ok(AREAS.includes(pregunta.area), `${pregunta.id}: área inválida`);
    assert.ok(niveles.has(pregunta.nivel), `${pregunta.id}: nivel inválido`);
    assert.ok(
      typeof pregunta.pregunta === "string" && pregunta.pregunta.trim().length > 10,
      `${pregunta.id}: enunciado demasiado corto`,
    );
    assert.ok(
      pregunta.pregunta.length < 600,
      `${pregunta.id}: enunciado sospechosamente largo`,
    );
  });
});

test("cada pregunta tiene exactamente 4 opciones distintas y no vacías", async () => {
  const banco = await cargarBanco();

  banco.forEach((pregunta) => {
    assert.equal(
      pregunta.opciones.length,
      4,
      `${pregunta.id}: debe tener 4 opciones`,
    );
    pregunta.opciones.forEach((opcion, indice) => {
      assert.equal(
        typeof opcion,
        "string",
        `${pregunta.id}: la opción ${indice} no es string`,
      );
      assert.ok(
        opcion.trim().length > 0,
        `${pregunta.id}: la opción ${indice} está vacía`,
      );
    });
    assert.equal(
      new Set(pregunta.opciones).size,
      4,
      `${pregunta.id}: hay opciones repetidas`,
    );
  });
});

test("la respuesta correcta apunta a una opción existente", async () => {
  const banco = await cargarBanco();

  banco.forEach((pregunta) => {
    assert.ok(
      Number.isInteger(pregunta.correcta) &&
        pregunta.correcta >= 0 &&
        pregunta.correcta < pregunta.opciones.length,
      `${pregunta.id}: índice correcto inválido (${pregunta.correcta})`,
    );
  });
});

test("cada pregunta incluye explicación y enlace de repaso", async () => {
  const banco = await cargarBanco();

  banco.forEach((pregunta) => {
    assert.ok(
      typeof pregunta.explicacion === "string" &&
        pregunta.explicacion.trim().length >= 40,
      `${pregunta.id}: explicación demasiado corta`,
    );
    assert.ok(pregunta.ref, `${pregunta.id}: falta el objeto ref`);
    assert.ok(
      typeof pregunta.ref.texto === "string" && pregunta.ref.texto.length > 0,
      `${pregunta.id}: ref.texto vacío`,
    );
    assert.match(
      pregunta.ref.url,
      /^https?:\/\//,
      `${pregunta.id}: ref.url inválida`,
    );
  });
});

test("no hay preguntas duplicadas (enunciado + código)", async () => {
  const banco = await cargarBanco();
  const claves = banco.map(
    (pregunta) => `${pregunta.pregunta.trim()}|${pregunta.codigo ?? ""}`,
  );
  assert.equal(new Set(claves).size, claves.length);
});

test("el área declarada coincide con el prefijo del id", async () => {
  const banco = await cargarBanco();
  const esperado = { html: "HTML", css: "CSS", js: "JS" };

  banco.forEach((pregunta) => {
    const prefijo = pregunta.id.split("-")[0];
    assert.equal(pregunta.area, esperado[prefijo], `${pregunta.id}: área incoherente`);
  });
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const RAIZ = fileURLToPath(new URL("../", import.meta.url));
const FASES = [2, 3, 4, 5, 6, 7, 8];
const NIVELES = new Set(["base", "medio", "avanzado"]);
const MIN_PREGUNTAS = 10;

function cargarFase(fase) {
  const ruta = resolve(RAIZ, `fase-${fase}`, "teoria", "preguntas.js");
  const codigo = readFileSync(ruta, "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(codigo, sandbox, { filename: ruta });
  return {
    config: sandbox.window.CONFIG_EXAMEN,
    banco: sandbox.window.BANCO_PREGUNTAS,
    ruta,
  };
}

test("cada fase 2–8 tiene configuración y banco de preguntas", () => {
  FASES.forEach((fase) => {
    const { config, banco } = cargarFase(fase);
    assert.ok(config, `fase ${fase}: falta CONFIG_EXAMEN`);
    assert.ok(Array.isArray(banco), `fase ${fase}: falta BANCO_PREGUNTAS`);
    assert.equal(config.fase, fase, `fase ${fase}: config.fase incorrecto`);
    assert.ok(
      typeof config.titulo === "string" && config.titulo.trim().length > 0,
      `fase ${fase}: falta título`,
    );
    assert.ok(
      typeof config.examenTitulo === "string" && config.examenTitulo.length > 0,
      `fase ${fase}: falta examenTitulo`,
    );
    assert.ok(
      typeof config.claveMejor === "string" &&
        config.claveMejor.includes(`fase${fase}`),
      `fase ${fase}: claveMejor debe incluir fase${fase}`,
    );
    assert.ok(config.umbralGlobal >= 50 && config.umbralGlobal <= 100);
    assert.ok(config.umbralArea >= 50 && config.umbralArea <= 100);
  });
});

test("cada fase tiene entre 3 y 5 áreas con ids únicos", () => {
  FASES.forEach((fase) => {
    const { config } = cargarFase(fase);
    assert.ok(Array.isArray(config.areas));
    assert.ok(config.areas.length >= 3 && config.areas.length <= 5);

    const ids = config.areas.map((area) => area.id);
    assert.equal(new Set(ids).size, ids.length, `fase ${fase}: áreas duplicadas`);

    config.areas.forEach((area) => {
      assert.ok(area.id && area.nombre, `fase ${fase}: área incompleta`);
      assert.ok(area.color && area.suave, `fase ${fase}: área sin colores`);
      assert.ok(
        typeof area.descripcion === "string",
        `fase ${fase}: área sin descripción`,
      );
    });
  });
});

test("cada banco tiene al menos 10 preguntas y todas las áreas están cubiertas", () => {
  FASES.forEach((fase) => {
    const { config, banco } = cargarFase(fase);
    assert.ok(
      banco.length >= MIN_PREGUNTAS,
      `fase ${fase}: solo ${banco.length} preguntas`,
    );

    const areas = new Set(config.areas.map((area) => area.id));
    const conteo = Object.fromEntries([...areas].map((area) => [area, 0]));

    banco.forEach((pregunta) => {
      assert.ok(
        areas.has(pregunta.area),
        `fase ${fase}: área desconocida en ${pregunta.id}`,
      );
      conteo[pregunta.area] += 1;
    });

    Object.entries(conteo).forEach(([area, total]) => {
      assert.ok(
        total >= 2,
        `fase ${fase}: el área ${area} solo tiene ${total} preguntas`,
      );
    });
  });
});

test("las preguntas tienen ids únicos y formato estable", () => {
  FASES.forEach((fase) => {
    const { banco } = cargarFase(fase);
    const ids = banco.map((pregunta) => pregunta.id);
    assert.equal(new Set(ids).size, ids.length, `fase ${fase}: ids duplicados`);

    ids.forEach((id) => {
      assert.match(id, /^[a-z0-9-]+-\d{2}$/, `fase ${fase}: id inválido ${id}`);
    });
  });
});

test("cada pregunta tiene enunciado, 4 opciones distintas y respuesta válida", () => {
  FASES.forEach((fase) => {
    const { banco } = cargarFase(fase);

    banco.forEach((pregunta) => {
      assert.ok(
        typeof pregunta.pregunta === "string" &&
          pregunta.pregunta.trim().length > 10,
        `fase ${fase}/${pregunta.id}: enunciado inválido`,
      );

      assert.equal(
        pregunta.opciones.length,
        4,
        `fase ${fase}/${pregunta.id}: debe tener 4 opciones`,
      );
      assert.equal(
        new Set(pregunta.opciones).size,
        4,
        `fase ${fase}/${pregunta.id}: opciones repetidas`,
      );
      pregunta.opciones.forEach((opcion) => {
        assert.ok(
          typeof opcion === "string" && opcion.trim().length > 0,
          `fase ${fase}/${pregunta.id}: opción vacía`,
        );
      });

      assert.ok(
        Number.isInteger(pregunta.correcta) &&
          pregunta.correcta >= 0 &&
          pregunta.correcta < 4,
        `fase ${fase}/${pregunta.id}: respuesta correcta inválida`,
      );

      assert.ok(
        NIVELES.has(pregunta.nivel),
        `fase ${fase}/${pregunta.id}: nivel inválido`,
      );
    });
  });
});

test("cada pregunta incluye explicación y referencia", () => {
  FASES.forEach((fase) => {
    const { banco } = cargarFase(fase);

    banco.forEach((pregunta) => {
      assert.ok(
        typeof pregunta.explicacion === "string" &&
          pregunta.explicacion.trim().length >= 40,
        `fase ${fase}/${pregunta.id}: explicación demasiado corta`,
      );
      assert.ok(
        pregunta.ref && pregunta.ref.texto && pregunta.ref.url,
        `fase ${fase}/${pregunta.id}: falta ref`,
      );
      assert.match(
        pregunta.ref.url,
        /^https?:\/\//,
        `fase ${fase}/${pregunta.id}: ref.url inválida`,
      );
    });
  });
});

test("no hay preguntas duplicadas dentro de una fase", () => {
  FASES.forEach((fase) => {
    const { banco } = cargarFase(fase);
    const claves = banco.map(
      (pregunta) => `${pregunta.pregunta}|${pregunta.codigo ?? ""}`,
    );
    assert.equal(
      new Set(claves).size,
      claves.length,
      `fase ${fase}: preguntas duplicadas`,
    );
  });
});

test("las claves de mejor marca no se repiten entre fases", () => {
  const claves = FASES.map((fase) => cargarFase(fase).config.claveMejor);
  assert.equal(new Set(claves).size, claves.length);
});

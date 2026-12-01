/**
 * Resumen de las pruebas de la Fase 1.
 * Ejecuta cada suite por separado y muestra un marcador limpio.
 *
 * Uso: npm run fase1:estado
 */

import { spawnSync } from "node:child_process";

const SUITES = [
  { nombre: "Teoría F1", glob: "fase-1/teoria/*.test.js" },
  { nombre: "HTML", glob: "fase-1/practica/01-html/*.test.js" },
  { nombre: "CSS", glob: "fase-1/practica/02-css/*.test.js" },
  { nombre: "Katas JS", glob: "fase-1/practica/03-js/katas/*.test.js" },
  { nombre: "DOM", glob: "fase-1/practica/04-dom/*.test.js" },
  { nombre: "Exámenes 2–8", glob: "fase-comun/*.test.js" },
];

function ejecutar(glob) {
  const resultado = spawnSync(
    process.execPath,
    ["--test", "--test-reporter=tap", glob],
    {
      encoding: "utf8",
      maxBuffer: 20 * 1024 * 1024,
      env: { ...process.env, NO_COLOR: "1" },
    },
  );

  const salida = `${resultado.stdout ?? ""}\n${resultado.stderr ?? ""}`;
  const leer = (etiqueta) => {
    const coincidencia = salida.match(
      new RegExp(`^# ${etiqueta} (\\d+)$`, "m"),
    );
    return coincidencia ? Number(coincidencia[1]) : null;
  };

  const total = leer("tests");
  const pasan = leer("pass");
  const fallan = leer("fail");

  if (total === null || pasan === null || fallan === null) {
    return { total: 0, pasan: 0, fallan: 1, error: true, salida };
  }

  return { total, pasan, fallan, error: false };
}

let total = 0;
let pasan = 0;
let fallan = 0;

console.log("\nRoadmap React — estado de las pruebas\n");

for (const suite of SUITES) {
  const resultado = ejecutar(suite.glob);
  total += resultado.total;
  pasan += resultado.pasan;
  fallan += resultado.fallan;

  const estado = resultado.fallan === 0 ? "OK" : "FALLA";
  const marcador = resultado.error ? "ERROR" : estado;
  console.log(
    `${suite.nombre.padEnd(13)} ${String(resultado.pasan).padStart(3)}/${String(
      resultado.total,
    ).padEnd(3)}  ${marcador}`,
  );

  if (resultado.error) {
    console.log(resultado.salida.split("\n").slice(0, 8).join("\n"));
  }
}

console.log(`\nTotal: ${pasan}/${total}  ·  fallan: ${fallan}\n`);

if (fallan > 0) {
  console.log("Ejecuta la suite que falla para ver el detalle:");
  console.log("  npm run fase1:test:teoria");
  console.log("  npm run fase1:test:html");
  console.log("  npm run fase1:test:css");
  console.log("  npm run fase1:test:katas");
  console.log("  npm run fase1:test:dom");
  console.log("  npm run examenes:test\n");
  process.exitCode = 1;
}

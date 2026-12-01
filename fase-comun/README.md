# Motor compartido de exámenes

Las fases 2–8 usan un único motor para no duplicar la interfaz ni la lógica de corrección.

## Archivos

| Archivo | Función |
|---|---|
| `examen.js` | Lógica: portada dinámica, modos, navegación, corrección, resultados y mejor marca |
| `examen.css` | Estilos del examen (claro/oscuro, responsive, foco) |
| `plantilla-examen.html` | Plantilla que se copia a `fase-N/teoria/examen.html` |
| `examenes.test.js` | Valida los 7 bancos de preguntas |
| `examen-ui.test.js` | Prueba el motor completo con el banco de la Fase 2 |

## Contrato de una fase

Cada `fase-N/teoria/preguntas.js` define dos globales:

```js
window.CONFIG_EXAMEN = {
  fase: 2,
  titulo: "Fundamentos de React",
  examenTitulo: "Examen de fundamentos de React",
  subtitulo: "…",
  duracion: "25–35",
  umbralGlobal: 80,
  umbralArea: 70,
  claveMejor: "fase2.examen.mejor.v1",
  areas: [
    {
      id: "jsx",
      nombre: "JSX",
      descripcion: "…",
      color: "#c2410c",
      suave: "#fff0e7",
    },
  ],
};

window.BANCO_PREGUNTAS = [
  {
    id: "jsx-01",
    area: "jsx",
    nivel: "base",
    pregunta: "…",
    opciones: ["…", "…", "…", "…"],
    correcta: 1,
    explicacion: "…",
    ref: { texto: "React · JSX", url: "https://react.dev/…" },
  },
];
```

Reglas:

- Cada `area` del banco debe existir en `CONFIG_EXAMEN.areas`.
- Al menos 2 preguntas por área.
- 4 opciones distintas y `correcta` entre 0 y 3.
- `id` único con formato `area-##`.
- Explicación y referencia obligatorias.
- Los colores se inyectan como custom properties (`--area-color`, `--area-suave`).

## Cómo añadir una fase

1. Copia `plantilla-examen.html` a `fase-N/teoria/examen.html`.
2. Crea `fase-N/teoria/preguntas.js` siguiendo el contrato.
3. Añade la fase a `examenes.html`, `ROADMAP.md` y `GLOSARIO.md`.
4. Ejecuta `npm run examenes:test`.
5. Prueba el examen en el navegador.

## Tests

```bash
npm run examenes:test
```

- 8 tests validan estructura, áreas, opciones, respuestas, explicaciones y claves.
- 3 tests prueban el motor: portada, examen completo y modo estudio.

La suite global `npm run estado` incluye estos tests junto a los de la Fase 1.

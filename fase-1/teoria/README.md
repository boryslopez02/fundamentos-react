# Teoría — Examen de la Fase 1

## Archivos

- `examen.html` — interfaz del examen. Ábrelo con doble clic o con `npm run dev`.
- `preguntas.js` — banco de 44 preguntas con respuesta correcta, explicación y enlace a MDN.
- `examen.js` — lógica: modos, navegación, corrección, resultados y persistencia.
- `examen.css` — estilos (claro/oscuro, responsive, foco visible).

## Modos

### Modo examen

- Orden aleatorio.
- No muestra corrección hasta el final.
- Sin apuntes.
- Guarda tu **mejor porcentaje** en `localStorage` (solo intentos de este modo).
- Úsalo para el diagnóstico de la sesión 1 y el cierre de la sesión 4.

### Modo estudio

- Preguntas agrupadas por área (HTML → CSS → JS).
- Al elegir una opción muestra al instante si es correcta, la explicación y el enlace de repaso.
- Puedes consultar apuntes.
- No guarda récord.
- Úsalo para repasar las áreas con menos de 70 %.

## Criterio

| Métrica | Mínimo |
|---------|--------|
| Global | 80 % |
| HTML | 70 % |
| CSS | 70 % |
| JS | 70 % |

El resultado indica «Apto» solo si se cumplen las cuatro condiciones.

## Atajos de teclado

- `1`–`4` o `A`–`D`: responder.
- `←` / `→`: pregunta anterior / siguiente.
- `Tab`: recorrer opciones y controles.

## Cómo usar el repaso

1. No memorices la letra correcta. Lee la explicación y el enlace.
2. Identifica el concepto exacto (p. ej. «shallow copy» o «especificidad»).
3. Vuelve al laboratorio donde se practica.
4. Espera al menos 48 horas y repite en modo examen.

## Añadir o editar preguntas

Edita `preguntas.js` respetando la estructura:

```js
{
  id: "html-13",
  area: "HTML",          // HTML | CSS | JS
  nivel: "base",         // base | medio | avanzado
  pregunta: "…",         // admite `código inline` entre backticks
  codigo: "…",           // opcional: bloque de código
  opciones: ["…", "…", "…", "…"],
  correcta: 1,           // índice 0-3
  explicacion: "…",
  ref: { texto: "MDN · …", url: "https://developer.mozilla.org/…" }
}
```

Si añades preguntas, actualiza los contadores del inicio del examen y de `README.md` de la fase.

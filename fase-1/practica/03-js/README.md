# Laboratorio 03 — JavaScript fundamental

10 katas con tests automáticos. El objetivo no es «que pasen», sino **poder explicar cada solución**.

## Cómo ejecutar

```bash
# Todas las katas
npm run fase1:test:katas

# Un solo archivo
node --test fase-1/practica/03-js/katas/01-sumar-hasta.test.js

# Modo vigilancia (todas las suites)
npm run fase1:test:watch
```

Los tests usan el runner nativo de Node (`node:test`), sin dependencias externas. Son **38 tests** en total.

## Reglas

1. **20 minutos máximo** por kata. Si te bloqueas, pide una pista (no la solución).
2. No leas `_soluciones/` hasta que los tests pasen o se agoten los 20 minutos.
3. No uses librerías externas.
4. En las katas 4 (`aplanar`) y 9 (`clonarProfundo`), implementa la recursión a mano. `Array.prototype.flat` y `structuredClone` quedan prohibidos **durante el aprendizaje**; después puedes comparar.
5. No modifiques los archivos `.test.js`. Si crees que un test está mal, avísame.
6. Ejecuta los tests con frecuencia. Un fallo bien leído vale más que diez cambios a ciegas.

## Orden y conceptos

| # | Kata | Concepto principal |
|---|------|--------------------|
| 01 | `sumarHasta` | Bucles, condiciones, casos límite |
| 02 | `esPalindromo` | Strings, normalización, arrays |
| 03 | `agruparPor` | `reduce`, objetos, funciones como argumento |
| 04 | `aplanar` | Recursión, copias, profundidad |
| 05 | `crearContador` | Closures, estado privado |
| 06 | `unaVez` | Closures, higher-order functions, `this` |
| 07 | `debounce` | Timers, closures, `this`, asincronía |
| 08 | `promiseAllLimit` | Promesas, concurrencia, orden |
| 09 | `clonarProfundo` | Recursión, `WeakMap`, ciclos |
| 10 | `fetchJSON` | `fetch`, `async/await`, errores HTTP |

## Después de cada kata

Responde en voz alta (o por escrito en `progreso.md`):

1. ¿Qué entrada rara podría romper mi solución?
2. ¿Qué complejidad tiene?
3. ¿Qué pasaría si el array/objeto fuera enorme?
4. ¿Puedo reescribirla en 5 líneas sin perder claridad?

## Soluciones

En `_soluciones/` hay una implementación de referencia por kata. Úsala para **comparar**, no para copiar. Si tu solución pasa los tests pero es distinta, es válida: coméntame las diferencias y las analizamos.

## Pistas por kata (sin destripar)

- **01**: hay una fórmula cerrada, pero el bucle también vale. Cuida `n <= 0`.
- **02**: normaliza antes de comparar: mayúsculas, tildes, espacios y signos.
- **03**: el acumulador puede ser un objeto; crea el array solo la primera vez que aparece una clave.
- **04**: una función que se llama a sí misma y reduce la profundidad. Caso base: profundidad 0 o elemento no-array.
- **05**: la variable del contador debe vivir en el ámbito de `crearContador`, no en el objeto devuelto.
- **06**: guarda un booleano y el primer resultado; usa `fn.apply(this, args)`.
- **07**: cada llamada cancela el temporizador anterior. Guarda el `this` de la función devuelta.
- **08**: lanza tareas hasta el límite; cuando una termina, lanza la siguiente. Índice propio para conservar el orden.
- **09**: `WeakMap` para no repetir objetos ya copiados y para cerrar ciclos. Date merece un caso especial.
- **10**: `fetch` no rechaza en 404/500. Comprueba `respuesta.ok` y lanza un error con el status.

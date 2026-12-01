# Reto — Fase 8: especialización

## Objetivo

Elegir un problema real del ecosistema y resolverlo con la herramienta adecuada, documentando el trade-off. No hay que hacer las cuatro rutas: elige una y hazla bien.

## Ruta A — Animación

- [ ] Transición de lista con entrada/salida (Motion o React Spring).
- [ ] Modal animado con foco accesible.
- [ ] `prefers-reduced-motion` respetado.
- [ ] 60 fps razonables; sin animar propiedades costosas.
- [ ] Documenta por qué no usaste CSS.

## Ruta B — Datos masivos

- [ ] Tabla de 5.000 filas con TanStack Table.
- [ ] Sorting, filtro y paginación o virtualización.
- [ ] Navegación por teclado y headers accesibles.
- [ ] Medición antes/después del DOM.
- [ ] Documenta por qué no usaste AG Grid.

## Ruta C — Internacionalización

- [ ] Español e inglés con i18next o React Intl.
- [ ] Namespaces y carga bajo demanda.
- [ ] Fechas, números y monedas con `Intl`.
- [ ] Plurales correctos.
- [ ] Cambio de idioma persistido.
- [ ] Prueba con textos 30 % más largos.

## Ruta D — Multiplataforma

- [ ] Una pantalla del tablero en React Native/Expo **o** en Tauri.
- [ ] Navegación y estado básicos.
- [ ] Acceso a una capacidad de la plataforma (notificación, archivo, ventana).
- [ ] Build de desarrollo funcionando.
- [ ] Documenta por qué elegiste esa plataforma.

## Criterios de aceptación

- [ ] La solución funciona y está probada.
- [ ] La decisión está justificada frente a alternativas.
- [ ] Se documenta el coste (bundle, complejidad, mantenimiento).
- [ ] Accesibilidad y rendimiento no se degradan.
- [ ] Hay una demo o instrucciones reproducibles.

## Autoevaluación

1. ¿Qué problema resolvió la herramienta que no resolvías bien a mano?
2. ¿Qué alternativa descartaste y por qué?
3. ¿Qué coste añade al proyecto?
4. ¿Qué parte de la accesibilidad sigue siendo tu responsabilidad?
5. ¿Merece la pena para el producto o era curiosidad?

## Cierre del roadmap

Con la Fase 8 terminas el mapa base. El siguiente paso no es aprender otra librería: es construir un producto completo, medirlo, desplegarlo y mantenerlo. Elige un proyecto real y recorre las fases que necesite.

# Fase 2 — Fundamentos de React

> Objetivo: entender el modelo mental de React y construir interfaces con JSX, componentes, props, estado, eventos y efectos. Sin router, sin librerías de estado, sin optimización prematura.

**Prerrequisito:** Fase 1 cerrada (HTML/CSS/JS + DOM).
**Examen:** [`teoria/examen.html`](teoria/examen.html) · **Reto:** [`practica/README.md`](practica/README.md)

---

## 1. El cambio de mental model

En la Fase 1 manipulabas el DOM a mano:

```js
lista.append(crearTarea("Estudiar"));
contador.textContent = "1 pendiente";
```

En React describes **cómo debe verse la interfaz para un estado dado** y React se encarga del DOM:

```jsx
function App() {
  const [tareas, setTareas] = useState([]);
  return <Lista tareas={tareas} />;
}
```

La pregunta deja de ser «¿qué nodo toco?» y pasa a ser «¿qué estado produce esta pantalla?».

> **UI = f(estado)**. Si la pantalla está mal, revisa el estado y el render, no busques el nodo.

---

## 2. JSX

JSX es una sintaxis que se compila a llamadas que crean elementos. No es HTML ni un string:

```jsx
const titulo = "Mis tareas";
const elemento = <h1 className="titulo">{titulo}</h1>;
```

Reglas que debes interiorizar:

- `className` en lugar de `class`; `htmlFor` en lugar de `for`.
- Las expresiones van entre `{}`: `{usuario.nombre}`, `{precio * 1.21}`.
- Un `if` no va dentro de JSX; usa un ternario o `&&`.
- Los componentes empiezan con mayúscula; las etiquetas HTML, con minúscula.
- Un componente debe devolver un solo nodo raíz; usa un fragmento `<>...</>` si no quieres un `<div>` extra.
- `style` recibe un objeto: `style={{ color: "red" }}`.

```jsx
function Saludo({ nombre, conectado }) {
  return (
    <>
      <h1>Hola, {nombre}</h1>
      {conectado ? <span>En línea</span> : <span>Desconectado</span>}
    </>
  );
}
```

### Listas y `key`

```jsx
<ul>
  {tareas.map((tarea) => (
    <li key={tarea.id}>{tarea.texto}</li>
  ))}
</ul>
```

`key` debe ser estable y única entre hermanos. Usa el id del dato. El índice solo es aceptable en listas estáticas que nunca se reordenan ni filtran.

---

## 3. Componentes y props

Un componente es una función que devuelve JSX. Los props son su entrada:

```jsx
function Tarjeta({ titulo, children }) {
  return (
    <article className="tarjeta">
      <h2>{titulo}</h2>
      <div>{children}</div>
    </article>
  );
}

<Tarjeta titulo="Hoy">
  <p>3 tareas pendientes</p>
</Tarjeta>
```

- **Props de solo lectura.** El hijo no muta los datos; si necesita cambiarlos, recibe un callback del padre.
- **Composición mediante `children`.** Evita props booleanas para cada variante.
- **Una responsabilidad por componente.** Si un componente tiene 200 líneas y cinco estados, probablemente son varios.

```jsx
function Boton({ onClick, children }) {
  return (
    <button type="button" onClick={onClick}>
      {children}
    </button>
  );
}
```

### Elevar el estado

Si dos componentes necesitan el mismo dato, el estado sube al ancestro común y se pasa por props. No dupliques estado en dos sitios: se desincroniza.

```jsx
function App() {
  const [filtro, setFiltro] = useState("todas");
  return (
    <>
      <Filtros valor={filtro} onCambiar={setFiltro} />
      <Lista filtro={filtro} />
    </>
  );
}
```

---

## 4. Estado y eventos

`useState` devuelve el valor actual y una función para actualizarlo:

```jsx
const [contador, setContador] = useState(0);

<button onClick={() => setContador(contador + 1)}>
  {contador}
</button>;
```

### Tres ideas que cuestan sangre

1. **El estado es una instantánea del render.** Después de `setContador(contador + 1)`, `contador` sigue valiendo lo mismo en ese render.
2. **Las actualizaciones se agrupan.** Dos `setContador(contador + 1)` en el mismo evento suman 1, no 2. Usa la forma funcional: `setContador((c) => c + 1)`.
3. **El setter programa un render, no cambia la variable.** No leas el estado justo después de setearlo esperando el nuevo valor.

### Formularios controlados

```jsx
const [texto, setTexto] = useState("");

<input
  value={texto}
  onChange={(evento) => setTexto(evento.target.value)}
/>;
```

El estado es la única fuente de verdad. Si olvidas `onChange`, el input queda bloqueado. Para formularios grandes, la Fase 3 introduce React Hook Form.

### Actualizar objetos y arrays sin mutar

```jsx
setUsuario({ ...usuario, nombre: "Ana" });
setTareas((tareas) => [...tareas, nuevaTarea]);
setTareas((tareas) => tareas.filter((t) => t.id !== id));
```

No hagas `tareas.push(...)` ni `usuario.nombre = ...`: React compara referencias y puedes perder renders.

---

## 5. Efectos

`useEffect` sincroniza el componente con algo externo: red, timers, suscripciones, `localStorage` o el título del documento. **No es un lugar para calcular datos derivados.**

```jsx
useEffect(() => {
  document.title = `${pendientes} pendientes`;
}, [pendientes]);
```

```jsx
useEffect(() => {
  const id = setInterval(() => setAhora(new Date()), 1000);
  return () => clearInterval(id);
}, []);
```

- El array de dependencias decide cuándo se vuelve a ejecutar.
- `[]` = solo tras el montaje (y cleanup al desmontar).
- Sin array = tras cada render; casi nunca es lo que quieres.
- La función de cleanup cancela timers, listeners o peticiones.
- En desarrollo, **StrictMode** monta, desmonta y vuelve a montar para detectar cleanups incorrectos. No lo desactives: te está enseñando un bug real.

### Lo que no va en un efecto

- Calcular un total a partir de props/estado: hazlo en el render.
- Sincronizar dos estados que podrían ser uno: deriva el segundo.
- Responder a un clic: usa el evento.

---

## 6. Errores comunes

| Error | Síntoma | Solución |
|---|---|---|
| Mutar el estado | La UI no cambia | Crea un objeto/array nuevo |
| `key={index}` con reordenación | Estado o foco en la fila equivocada | Usa un id estable |
| `setState` dentro del render | Bucle infinito | Mueve la lógica a un evento o efecto con dependencias |
| Efecto sin dependencias | Peticiones/timers en cada render | Declara dependencias o usa `[]` |
| Dependencia que falta | El efecto usa un valor viejo | Incluye todo valor reactivo que lea |
| Estado duplicado | Datos incoherentes | Una fuente de verdad + derivados |
| Componente en minúscula | Se renderiza como tag HTML | Empieza con mayúscula |
| Input sin `onChange` | No se puede escribir | `value` + `onChange` |

---

## 7. Práctica de la fase

**Reto:** reconstruir la lista de tareas de la Fase 1 en React, pero con componentes:

- `App` dueño del estado.
- `FormularioTarea` controlado, con validación de vacío.
- `ListaTareas` con `key` estable.
- `Tarea` con checkbox, texto y botón eliminar.
- `Filtros` con `aria-pressed`.
- Contador de pendientes y persistencia en `localStorage` con `useEffect`.
- Sin router, sin Zustand, sin Tailwind.

Detalle y criterios de aceptación en [`practica/README.md`](practica/README.md).

---

## 8. Checklist de dominio

- [ ] Explico por qué JSX no es HTML.
- [ ] Distingo props de estado y sé cuándo elevar estado.
- [ ] Escribo listas con `key` estable.
- [ ] Sé por qué `setCount(count + 1)` dos veces suma 1.
- [ ] Escribo un input controlado sin mirar.
- [ ] Explico qué hace el array de dependencias de `useEffect`.
- [ ] Escribo un cleanup para un timer o listener.
- [ ] Sé qué es StrictMode y por qué duplica efectos en desarrollo.
- [ ] Evito mutar arrays y objetos del estado.

## 9. Recursos

- [react.dev · Learn React](https://react.dev/learn)
- [react.dev · Describing the UI](https://react.dev/learn/describing-the-ui)
- [react.dev · Adding Interactivity](https://react.dev/learn/adding-interactivity)
- [react.dev · Managing State](https://react.dev/learn/managing-state)
- [react.dev · Escape Hatches](https://react.dev/learn/escape-hatches)
- [React DevTools](https://react.dev/learn/react-developer-tools)

Cuando termines, haz el [examen de la fase](teoria/examen.html) en modo examen y luego el [reto práctico](practica/README.md).

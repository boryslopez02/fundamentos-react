/**
 * Solución de referencia — Laboratorio 04.
 * Úsala solo después de intentar la implementación por tu cuenta.
 */

const CLAVE = "fase1.tareas.v1";

const estado = {
  tareas: [],
  filtro: "todas",
};

const formulario = document.querySelector("#formulario");
const entrada = document.querySelector("#nueva-tarea");
const lista = document.querySelector("#lista");
const contador = document.querySelector("#contador");
const vacio = document.querySelector("#vacio");
const anuncio = document.querySelector("#anuncio");
const limpiar = document.querySelector("#limpiar");
const botonesFiltro = document.querySelectorAll("[data-filtro]");

const EJEMPLOS = [
  "Repasar el box model",
  "Practicar closures",
  "Construir la lista de tareas",
];

function nuevoId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function anunciar(mensaje) {
  anuncio.textContent = "";
  anuncio.textContent = mensaje;
}

function esTarea(valor) {
  return (
    valor !== null &&
    typeof valor === "object" &&
    typeof valor.id === "string" &&
    typeof valor.texto === "string" &&
    typeof valor.completada === "boolean"
  );
}

function cargarTareas() {
  const crudo = localStorage.getItem(CLAVE);

  if (crudo === null) {
    estado.tareas = EJEMPLOS.map((texto) => ({
      id: nuevoId(),
      texto,
      completada: false,
    }));
    guardarTareas();
    return;
  }

  try {
    const datos = JSON.parse(crudo);
    estado.tareas = Array.isArray(datos)
      ? datos.filter(esTarea).map(({ id, texto, completada }) => ({
          id,
          texto,
          completada,
        }))
      : [];
  } catch {
    estado.tareas = [];
  }
}

function guardarTareas() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado.tareas));
  } catch {
    anunciar("No se pudo guardar en este navegador.");
  }
}

function tareasVisibles() {
  if (estado.filtro === "activas") {
    return estado.tareas.filter((tarea) => !tarea.completada);
  }
  if (estado.filtro === "completadas") {
    return estado.tareas.filter((tarea) => tarea.completada);
  }
  return estado.tareas.slice();
}

function agregarTarea(texto) {
  const limpio = texto.trim();

  if (!limpio) {
    anunciar("Escribe una tarea antes de añadirla.");
    entrada.value = "";
    entrada.focus();
    return;
  }

  const recortado = limpio.slice(0, 80);
  estado.tareas.push({
    id: nuevoId(),
    texto: recortado,
    completada: false,
  });

  guardarTareas();
  render();
  entrada.value = "";
  entrada.focus();
  anunciar(`Tarea añadida: ${recortado}`);
}

function alternarTarea(id, completada) {
  const tarea = estado.tareas.find((item) => item.id === id);
  if (!tarea) return;

  tarea.completada = completada;
  guardarTareas();
  render();
  anunciar(completada ? "Tarea completada." : "Tarea marcada como activa.");
}

function eliminarTarea(id) {
  const tarea = estado.tareas.find((item) => item.id === id);
  estado.tareas = estado.tareas.filter((item) => item.id !== id);
  guardarTareas();
  render();
  if (tarea) anunciar(`Tarea eliminada: ${tarea.texto}`);
}

function limpiarCompletadas() {
  const cantidad = estado.tareas.filter((tarea) => tarea.completada).length;
  if (cantidad === 0) {
    anunciar("No hay tareas completadas que limpiar.");
    return;
  }

  estado.tareas = estado.tareas.filter((tarea) => !tarea.completada);
  guardarTareas();
  render();
  anunciar(
    cantidad === 1
      ? "Se eliminó 1 tarea completada."
      : `Se eliminaron ${cantidad} tareas completadas.`,
  );
}

function cambiarFiltro(filtro) {
  estado.filtro = filtro;
  render();
}

function crearElementoTarea(tarea) {
  const item = document.createElement("li");
  item.className = `tarea${tarea.completada ? " completada" : ""}`;
  item.dataset.id = tarea.id;

  const label = document.createElement("label");
  label.className = "tarea-check";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = tarea.completada;

  const texto = document.createElement("span");
  texto.className = "tarea-texto";
  texto.textContent = tarea.texto;

  label.append(checkbox, texto);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "eliminar";
  boton.setAttribute("aria-label", `Eliminar «${tarea.texto}»`);
  boton.textContent = "×";

  item.append(label, boton);
  return item;
}

function render() {
  lista.replaceChildren();
  const visibles = tareasVisibles();

  visibles.forEach((tarea) => {
    lista.append(crearElementoTarea(tarea));
  });

  const pendientes = estado.tareas.filter((tarea) => !tarea.completada).length;
  contador.textContent = `${pendientes} ${
    pendientes === 1 ? "pendiente" : "pendientes"
  }`;

  vacio.hidden = visibles.length !== 0;
  if (!vacio.hidden) {
    if (estado.filtro === "activas") {
      vacio.textContent = "No hay tareas activas.";
    } else if (estado.filtro === "completadas") {
      vacio.textContent = "No hay tareas completadas.";
    } else {
      vacio.textContent = "Todavía no hay tareas. Añade la primera.";
    }
  }

  botonesFiltro.forEach((boton) => {
    boton.setAttribute(
      "aria-pressed",
      String(boton.dataset.filtro === estado.filtro),
    );
  });

  limpiar.disabled = !estado.tareas.some((tarea) => tarea.completada);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  agregarTarea(entrada.value);
});

lista.addEventListener("change", (evento) => {
  const checkbox = evento.target.closest('input[type="checkbox"]');
  if (!checkbox) return;

  const item = checkbox.closest(".tarea");
  if (item) alternarTarea(item.dataset.id, checkbox.checked);
});

lista.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".eliminar");
  if (!boton) return;

  const item = boton.closest(".tarea");
  if (item) eliminarTarea(item.dataset.id);
});

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => cambiarFiltro(boton.dataset.filtro));
});

limpiar.addEventListener("click", limpiarCompletadas);

cargarTareas();
render();

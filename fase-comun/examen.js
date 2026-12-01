(() => {
  "use strict";

  const CONFIG = window.CONFIG_EXAMEN;
  const BANCO = window.BANCO_PREGUNTAS;

  if (
    !CONFIG ||
    !Array.isArray(CONFIG.areas) ||
    CONFIG.areas.length === 0 ||
    !Array.isArray(BANCO) ||
    BANCO.length === 0
  ) {
    document.body.innerHTML =
      "<p style='padding:2rem;font-family:sans-serif'>No se pudo cargar el examen: faltan CONFIG_EXAMEN o BANCO_PREGUNTAS.</p>";
    return;
  }

  const AREAS = CONFIG.areas.map((area) => area.id);
  const AREA_POR_ID = Object.fromEntries(
    CONFIG.areas.map((area) => [area.id, area]),
  );
  const LETRAS = ["A", "B", "C", "D"];
  const CLAVE_MEJOR =
    CONFIG.claveMejor || `fase${CONFIG.fase}.examen.mejor.v1`;
  const UMBRAL_GLOBAL = CONFIG.umbralGlobal ?? 80;
  const UMBRAL_AREA = CONFIG.umbralArea ?? 70;

  const $ = (selector, raiz = document) => raiz.querySelector(selector);
  const $$ = (selector, raiz = document) =>
    Array.from(raiz.querySelectorAll(selector));

  const pantallas = {
    inicio: $("#pantalla-inicio"),
    examen: $("#pantalla-examen"),
    resultado: $("#pantalla-resultado"),
  };

  const estado = {
    modo: null,
    orden: [],
    indice: 0,
    respuestas: new Map(),
    finalizado: false,
    inicioMs: 0,
    temporizador: null,
  };

  /* ───────────────────── Utilidades ───────────────────── */

  const MAPA_HTML = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, (caracter) => MAPA_HTML[caracter]);
  }

  function formatear(texto) {
    return escaparHTML(texto).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function barajar(lista) {
    for (let i = lista.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [lista[i], lista[j]] = [lista[j], lista[i]];
    }
    return lista;
  }

  function pad(numero) {
    return String(numero).padStart(2, "0");
  }

  function dosDecimales(numero) {
    return Math.round(numero * 10) / 10;
  }

  function preguntaActual() {
    return BANCO[estado.orden[estado.indice]];
  }

  function mostrarPantalla(nombre) {
    Object.entries(pantallas).forEach(([clave, nodo]) => {
      nodo.hidden = clave !== nombre;
    });
    window.scrollTo(0, 0);
  }

  function aplicarArea(nodo, idArea) {
    const area = AREA_POR_ID[idArea];

    nodo.classList.add("area");
    nodo.textContent = area?.nombre ?? idArea;
    if (area) {
      nodo.style.setProperty("--area-color", area.color);
      nodo.style.setProperty("--area-suave", area.suave);
    }
    return nodo;
  }

  function crearEtiquetaArea(idArea) {
    const etiqueta = document.createElement("span");
    return aplicarArea(etiqueta, idArea);
  }

  /* ───────────────────── Inicio dinámico ───────────────────── */

  function rellenarInicio() {
    document.title = `Fase ${CONFIG.fase} · ${CONFIG.examenTitulo || CONFIG.titulo} · Fundamentos React`;
    const metaDescripcion = document.querySelector('meta[name="description"]');
    if (metaDescripcion && CONFIG.subtitulo) {
      metaDescripcion.setAttribute("content", CONFIG.subtitulo);
    }

    $("#marca-fase").textContent = `Fase ${CONFIG.fase} · ${CONFIG.titulo}`;
    $("#fase-kicker").textContent = `Fase ${CONFIG.fase} · ${CONFIG.titulo}`;
    $("#titulo-examen").textContent =
      CONFIG.examenTitulo || `Examen de ${CONFIG.titulo}`;
    $("#subtitulo-examen").textContent = CONFIG.subtitulo || "";

    const datos = $("#datos-examen");
    datos.innerHTML = `
      <li><strong>${BANCO.length}</strong> preguntas</li>
      <li><strong>${AREAS.length}</strong> áreas</li>
      <li><strong>${escaparHTML(CONFIG.duracion || "25–35")}</strong> min</li>
      <li><strong>1</strong> respuesta correcta</li>
    `;

    $("#criterio-texto").textContent = `≥ ${UMBRAL_GLOBAL} % global y ≥ ${UMBRAL_AREA} % en cada área. Si no llegas, el examen te dice exactamente qué repasar.`;

    const temario = $("#temario");
    temario.innerHTML = "";
    CONFIG.areas.forEach((area) => {
      const total = BANCO.filter((pregunta) => pregunta.area === area.id).length;

      const tarjeta = document.createElement("div");
      tarjeta.className = "tema";
      tarjeta.style.setProperty("--area-color", area.color);
      tarjeta.style.setProperty("--area-suave", area.suave);

      const cifra = document.createElement("span");
      cifra.className = "tema-cifra";
      cifra.textContent = String(total);

      const titulo = document.createElement("h3");
      titulo.textContent = area.nombre;

      const descripcion = document.createElement("p");
      descripcion.textContent = area.descripcion || "";

      tarjeta.append(cifra, titulo, descripcion);
      temario.append(tarjeta);
    });

    actualizarMejorMarca();
  }

  /* ───────────────────── Cronómetro ───────────────────── */

  function actualizarTiempo() {
    if (!estado.inicioMs) return;
    const segundos = Math.floor((Date.now() - estado.inicioMs) / 1000);
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const resto = segundos % 60;
    $("#tiempo").textContent =
      horas > 0
        ? `${horas}:${pad(minutos)}:${pad(resto)}`
        : `${pad(minutos)}:${pad(resto)}`;
  }

  function iniciarCronometro() {
    detenerCronometro();
    estado.inicioMs = Date.now();
    actualizarTiempo();
    $("#cronometro").hidden = false;
    estado.temporizador = window.setInterval(actualizarTiempo, 1000);
  }

  function detenerCronometro() {
    if (estado.temporizador) {
      window.clearInterval(estado.temporizador);
      estado.temporizador = null;
    }
    $("#cronometro").hidden = true;
  }

  /* ───────────────────── Mejor marca ───────────────────── */

  function mostrarInicio() {
    estado.modo = null;
    estado.finalizado = false;
    detenerCronometro();
    mostrarPantalla("inicio");
    actualizarMejorMarca();
    const titulo = $("#pantalla-inicio h1");
    titulo.setAttribute("tabindex", "-1");
    titulo.focus({ preventScroll: true });
  }

  function actualizarMejorMarca() {
    const nodo = $("#mejor-marca");
    let guardado = null;
    try {
      guardado = JSON.parse(window.localStorage.getItem(CLAVE_MEJOR) || "null");
    } catch {
      guardado = null;
    }

    if (!guardado || typeof guardado.pct !== "number") {
      nodo.hidden = true;
      return;
    }

    const fecha = new Date(guardado.fecha);
    const fechaTexto = Number.isNaN(fecha.getTime())
      ? ""
      : fecha.toLocaleDateString("es-ES", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });

    nodo.innerHTML = `Mejor examen: <strong>${guardado.pct} %</strong> · ${guardado.ok}/${guardado.total} <span>${escaparHTML(
      fechaTexto,
    )}</span>`;
    nodo.hidden = false;
  }

  function guardarMejorMarca(resultado) {
    if (estado.modo !== "examen") return;
    try {
      const previo = JSON.parse(window.localStorage.getItem(CLAVE_MEJOR) || "null");
      if (!previo || resultado.pct > previo.pct) {
        window.localStorage.setItem(
          CLAVE_MEJOR,
          JSON.stringify({
            pct: resultado.pct,
            ok: resultado.ok,
            total: resultado.total,
            fecha: new Date().toISOString(),
          }),
        );
      }
    } catch {
      /* localStorage puede estar deshabilitado. */
    }
  }

  /* ───────────────────── Examen ───────────────────── */

  function iniciar(modo) {
    estado.modo = modo;
    estado.orden = BANCO.map((_, indice) => indice);

    if (modo === "examen") {
      barajar(estado.orden);
    } else {
      estado.orden.sort(
        (a, b) =>
          AREAS.indexOf(BANCO[a].area) - AREAS.indexOf(BANCO[b].area),
      );
    }

    estado.indice = 0;
    estado.respuestas = new Map();
    estado.finalizado = false;

    $("#modo-activo").textContent =
      modo === "examen"
        ? "Modo examen · sin ayudas"
        : "Modo estudio · con explicaciones";
    $("#btn-finalizar").textContent =
      modo === "examen" ? "Finalizar" : "Ver resultados";

    mostrarPantalla("examen");
    iniciarCronometro();
    renderPregunta();
  }

  function renderPregunta() {
    const pregunta = preguntaActual();
    const seleccionada = estado.respuestas.get(pregunta.id);

    $("#contador").textContent = `Pregunta ${estado.indice + 1} de ${BANCO.length}`;

    aplicarArea($("#etiqueta-area"), pregunta.area);
    $("#etiqueta-nivel").textContent = pregunta.nivel;

    const titulo = $("#pregunta-titulo");
    titulo.innerHTML = formatear(pregunta.pregunta);

    const bloqueCodigo = $("#pregunta-codigo");
    if (pregunta.codigo) {
      bloqueCodigo.hidden = false;
      $("#pregunta-codigo code").textContent = pregunta.codigo;
    } else {
      bloqueCodigo.hidden = true;
      $("#pregunta-codigo code").textContent = "";
    }

    renderOpciones(pregunta, seleccionada);

    const feedback = $("#feedback");
    feedback.hidden = true;
    feedback.className = "feedback";
    feedback.innerHTML = "";

    if (estado.modo === "estudio" && seleccionada !== undefined) {
      revelarRespuesta(pregunta, seleccionada);
    }

    const progreso = ((estado.indice + 1) / BANCO.length) * 100;
    $("#barra-progreso").style.width = `${progreso}%`;
    $(".progreso").setAttribute("aria-valuenow", String(Math.round(progreso)));

    $("#btn-anterior").disabled = estado.indice === 0;
    $("#btn-siguiente").textContent =
      estado.indice === BANCO.length - 1 ? "Ver resultados →" : "Siguiente →";

    actualizarPaleta();
    titulo.focus({ preventScroll: true });
  }

  function renderOpciones(pregunta, seleccionada) {
    const contenedor = $("#opciones");
    contenedor.innerHTML = "";

    pregunta.opciones.forEach((texto, indice) => {
      const label = document.createElement("label");
      label.className = "opcion";
      if (seleccionada === indice) label.classList.add("seleccionada");

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "opcion";
      input.value = String(indice);
      input.id = `opcion-${indice}`;
      input.checked = seleccionada === indice;

      const letra = document.createElement("span");
      letra.className = "letra";
      letra.textContent = LETRAS[indice];
      letra.setAttribute("aria-hidden", "true");

      const contenido = document.createElement("span");
      contenido.className = "texto-opcion";
      contenido.innerHTML = formatear(texto);

      label.append(input, letra, contenido);
      contenedor.append(label);
    });
  }

  function seleccionar(indice) {
    const pregunta = preguntaActual();
    if (!pregunta || indice < 0 || indice >= pregunta.opciones.length) return;
    if (estado.modo === "estudio" && estado.respuestas.has(pregunta.id)) return;

    estado.respuestas.set(pregunta.id, indice);

    $$(".opcion", $("#opciones")).forEach((label, posicion) => {
      label.classList.toggle("seleccionada", posicion === indice);
    });
    $$('input[name="opcion"]', $("#opciones")).forEach((input, posicion) => {
      input.checked = posicion === indice;
    });

    actualizarPaleta();

    if (estado.modo === "estudio") {
      revelarRespuesta(pregunta, indice, true);
    }
  }

  function revelarRespuesta(pregunta, elegida, moverFoco = false) {
    const acierto = elegida === pregunta.correcta;

    $$('input[name="opcion"]', $("#opciones")).forEach((input) => {
      input.disabled = true;
    });
    $$(".opcion", $("#opciones")).forEach((label, posicion) => {
      label.classList.add("bloqueada");
      if (posicion === pregunta.correcta) label.classList.add("correcta");
      if (posicion === elegida && !acierto) label.classList.add("incorrecta");
    });

    const feedback = $("#feedback");
    feedback.className = `feedback ${acierto ? "ok" : "bad"}`;
    feedback.innerHTML = `
      <strong>${acierto ? "✓ Correcto" : "✗ Incorrecto"}</strong>
      ${
        acierto
          ? ""
          : `<p>La respuesta correcta es <strong>${LETRAS[pregunta.correcta]}</strong>: ${formatear(
              pregunta.opciones[pregunta.correcta],
            )}</p>`
      }
      <p>${formatear(pregunta.explicacion)}</p>
      <a class="ref" href="${escaparHTML(pregunta.ref.url)}" target="_blank" rel="noreferrer">
        Repasar en ${escaparHTML(pregunta.ref.texto)} →
      </a>
    `;
    feedback.hidden = false;

    if (moverFoco) {
      $("#btn-siguiente").focus({ preventScroll: true });
    }
  }

  function actualizarPaleta() {
    const paleta = $("#paleta");
    paleta.innerHTML = "";

    estado.orden.forEach((indiceBanco, posicion) => {
      const pregunta = BANCO[indiceBanco];
      const respondida = estado.respuestas.has(pregunta.id);
      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = String(posicion + 1);
      if (posicion === estado.indice) {
        boton.classList.add("actual");
        boton.setAttribute("aria-current", "true");
      } else if (respondida) {
        boton.classList.add("respondida");
      }
      boton.setAttribute(
        "aria-label",
        `Ir a la pregunta ${posicion + 1}${respondida ? ", respondida" : ", pendiente"}`,
      );
      boton.addEventListener("click", () => irA(posicion));
      paleta.append(boton);
    });

    $("#respondidas").textContent = `${estado.respuestas.size} de ${BANCO.length} respondidas`;
  }

  function irA(posicion) {
    if (posicion < 0 || posicion >= estado.orden.length) return;
    estado.indice = posicion;
    renderPregunta();
  }

  function irAnterior() {
    if (estado.indice > 0) irA(estado.indice - 1);
  }

  function irSiguiente() {
    if (estado.indice === estado.orden.length - 1) {
      finalizar();
    } else {
      irA(estado.indice + 1);
    }
  }

  function salir() {
    if (estado.finalizado) {
      mostrarInicio();
      return;
    }
    const confirmado = window.confirm(
      "¿Salir del examen? Se perderá el progreso de este intento.",
    );
    if (!confirmado) return;
    estado.modo = null;
    estado.respuestas = new Map();
    mostrarInicio();
  }

  /* ───────────────────── Resultados ───────────────────── */

  function calcularResultado() {
    const porArea = {};
    AREAS.forEach((area) => {
      porArea[area] = { ok: 0, total: 0 };
    });

    let ok = 0;
    const fallos = [];

    BANCO.forEach((pregunta) => {
      porArea[pregunta.area].total += 1;
      const elegida = estado.respuestas.get(pregunta.id);
      if (elegida === pregunta.correcta) {
        ok += 1;
        porArea[pregunta.area].ok += 1;
      } else {
        fallos.push({ pregunta, elegida });
      }
    });

    const total = BANCO.length;
    const pct = Math.round((ok / total) * 100);
    const areasSuficientes = AREAS.every(
      (area) =>
        porArea[area].total > 0 &&
        (porArea[area].ok / porArea[area].total) * 100 >= UMBRAL_AREA,
    );

    return {
      ok,
      total,
      pct,
      porArea,
      fallos,
      areasSuficientes,
      aprobado: pct >= UMBRAL_GLOBAL && areasSuficientes,
    };
  }

  function finalizar() {
    if (estado.finalizado) return;

    const sinResponder = BANCO.length - estado.respuestas.size;
    if (sinResponder > 0) {
      const mensaje = `Quedan ${sinResponder} ${
        sinResponder === 1 ? "pregunta sin responder" : "preguntas sin responder"
      }. ¿Quieres ver el resultado igualmente?`;
      if (!window.confirm(mensaje)) return;
    }

    estado.finalizado = true;
    detenerCronometro();
    mostrarResultados();
  }

  function mostrarResultados() {
    const resultado = calcularResultado();

    $("#resultado-titulo").textContent = resultado.aprobado
      ? "Base sólida"
      : "Toca reforzar";
    $("#porcentaje").textContent = `${resultado.pct} %`;
    $("#aciertos").textContent = `${resultado.ok} / ${resultado.total}`;

    const aro = $("#aro-resultado");
    aro.style.setProperty("--pct", String(resultado.pct));
    aro.classList.toggle("aprobado", resultado.aprobado);
    aro.classList.toggle("reforzar", !resultado.aprobado);

    const mensaje = $("#resultado-mensaje");
    if (resultado.aprobado) {
      mensaje.textContent = `Cumples el criterio: ${UMBRAL_GLOBAL} % global y ${UMBRAL_AREA} % por área. Revisa igualmente los fallos y completa el reto práctico antes de pasar a la siguiente fase.`;
    } else if (resultado.pct >= UMBRAL_GLOBAL && !resultado.areasSuficientes) {
      mensaje.textContent = `El global es suficiente, pero hay al menos un área por debajo del ${UMBRAL_AREA} %. Refuerza esa área en modo estudio y repite el examen.`;
    } else {
      mensaje.textContent = `Aún no llegas al criterio (${UMBRAL_GLOBAL} % global y ${UMBRAL_AREA} % por área). Usa el repaso de abajo, vuelve a la clase y repite el examen en 48 horas.`;
    }

    renderAreas(resultado.porArea);
    renderFallos(resultado.fallos);
    guardarMejorMarca(resultado);
    actualizarMejorMarca();

    mostrarPantalla("resultado");
    const titulo = $("#resultado-titulo");
    titulo.setAttribute("tabindex", "-1");
    titulo.focus({ preventScroll: true });
  }

  function renderAreas(porArea) {
    const contenedor = $("#areas");
    contenedor.innerHTML = "";

    AREAS.forEach((area) => {
      const datos = porArea[area];
      const pct = datos.total === 0 ? 0 : (datos.ok / datos.total) * 100;

      const fila = document.createElement("div");
      fila.className = "area-fila";
      if (pct >= UMBRAL_AREA) fila.classList.add("aprobada");
      else fila.classList.add("floja");

      const info = document.createElement("div");
      info.className = "area-info";

      const izquierda = document.createElement("div");
      izquierda.append(crearEtiquetaArea(area));

      const cifra = document.createElement("strong");
      cifra.textContent = `${datos.ok} / ${datos.total} · ${dosDecimales(pct)} %`;

      info.append(izquierda, cifra);

      const barra = document.createElement("div");
      barra.className = "mini-progreso";
      barra.setAttribute("role", "progressbar");
      barra.setAttribute("aria-label", `Aciertos en ${AREA_POR_ID[area].nombre}`);
      barra.setAttribute("aria-valuemin", "0");
      barra.setAttribute("aria-valuemax", "100");
      barra.setAttribute("aria-valuenow", String(Math.round(pct)));

      const relleno = document.createElement("span");
      relleno.style.width = `${pct}%`;
      barra.append(relleno);

      fila.append(info, barra);
      contenedor.append(fila);
    });
  }

  function renderFallos(fallos) {
    const contenedor = $("#fallos");
    const intro = $("#repaso-intro");
    contenedor.innerHTML = "";

    if (fallos.length === 0) {
      intro.textContent =
        "Sin fallos. Buen trabajo: repite el examen en unos días para consolidar.";
      const aviso = document.createElement("p");
      aviso.className = "texto-suave";
      aviso.textContent = "No hay preguntas para repasar en este intento.";
      contenedor.append(aviso);
      return;
    }

    intro.textContent = `Repasa estas ${fallos.length} ${
      fallos.length === 1 ? "pregunta" : "preguntas"
    }. No memorices la opción: entiende la explicación y vuelve a la clase.`;

    fallos.forEach(({ pregunta, elegida }) => {
      const articulo = document.createElement("article");
      articulo.className = "fallo";

      const cabecera = document.createElement("div");
      cabecera.className = "fallo-cabecera";
      cabecera.append(crearEtiquetaArea(pregunta.area));

      const nivel = document.createElement("span");
      nivel.className = "nivel";
      nivel.textContent = pregunta.nivel;
      cabecera.append(nivel);

      const titulo = document.createElement("h3");
      titulo.innerHTML = formatear(pregunta.pregunta);
      cabecera.append(titulo);

      const lista = document.createElement("dl");

      const dtTu = document.createElement("dt");
      dtTu.textContent = "Tu respuesta";
      const ddTu = document.createElement("dd");
      ddTu.className = "tu-respuesta";
      if (elegida === undefined) {
        ddTu.textContent = "Sin responder";
      } else {
        ddTu.innerHTML = `<strong>${LETRAS[elegida]}</strong> · ${formatear(
          pregunta.opciones[elegida],
        )}`;
      }

      const dtCorrecta = document.createElement("dt");
      dtCorrecta.textContent = "Correcta";
      const ddCorrecta = document.createElement("dd");
      ddCorrecta.className = "correcta";
      ddCorrecta.innerHTML = `<strong>${LETRAS[pregunta.correcta]}</strong> · ${formatear(
        pregunta.opciones[pregunta.correcta],
      )}`;

      lista.append(dtTu, ddTu, dtCorrecta, ddCorrecta);

      const explicacion = document.createElement("p");
      explicacion.className = "explicacion";
      explicacion.innerHTML = formatear(pregunta.explicacion);

      const enlace = document.createElement("a");
      enlace.className = "ref";
      enlace.href = pregunta.ref.url;
      enlace.target = "_blank";
      enlace.rel = "noreferrer";
      enlace.textContent = `Repasar en ${pregunta.ref.texto} →`;

      articulo.append(cabecera, lista, explicacion, enlace);
      contenedor.append(articulo);
    });
  }

  /* ───────────────────── Eventos ───────────────────── */

  $$("[data-modo]").forEach((boton) => {
    boton.addEventListener("click", () => iniciar(boton.dataset.modo));
  });

  $("#form-opciones").addEventListener("change", (evento) => {
    const input = evento.target;
    if (!(input instanceof HTMLInputElement) || input.type !== "radio") return;
    seleccionar(Number(input.value));
  });

  $("#btn-anterior").addEventListener("click", irAnterior);
  $("#btn-siguiente").addEventListener("click", irSiguiente);
  $("#btn-finalizar").addEventListener("click", finalizar);
  $("#btn-salir").addEventListener("click", salir);

  $("#btn-repetir").addEventListener("click", () => {
    iniciar(estado.modo === "estudio" ? "estudio" : "examen");
  });
  $("#btn-estudiar").addEventListener("click", () => iniciar("estudio"));
  $("#btn-inicio").addEventListener("click", mostrarInicio);

  document.addEventListener("keydown", (evento) => {
    if (!estado.modo || estado.finalizado || pantallas.examen.hidden) return;

    const objetivo = evento.target;
    const enControl =
      objetivo instanceof HTMLElement && objetivo.matches("input, textarea, select");

    if (/^[1-4]$/.test(evento.key)) {
      evento.preventDefault();
      seleccionar(Number(evento.key) - 1);
      return;
    }

    if (/^[a-dA-D]$/.test(evento.key)) {
      evento.preventDefault();
      seleccionar(evento.key.toLowerCase().charCodeAt(0) - 97);
      return;
    }

    if (enControl) return;

    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      irSiguiente();
    } else if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      irAnterior();
    }
  });

  rellenarInicio();
})();

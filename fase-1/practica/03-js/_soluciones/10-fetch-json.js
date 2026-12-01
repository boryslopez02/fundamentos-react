export async function fetchJSON(url, opciones) {
  const respuesta = await fetch(url, opciones);

  if (!respuesta.ok) {
    throw new Error(`HTTP ${respuesta.status}`);
  }

  return respuesta.json();
}

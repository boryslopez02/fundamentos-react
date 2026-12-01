export function clonarProfundo(valor, vistos = new WeakMap()) {
  if (valor === null || typeof valor !== "object") {
    return valor;
  }

  if (valor instanceof Date) {
    return new Date(valor.getTime());
  }

  if (vistos.has(valor)) {
    return vistos.get(valor);
  }

  const copia = Array.isArray(valor) ? [] : {};
  vistos.set(valor, copia);

  for (const clave of Object.keys(valor)) {
    copia[clave] = clonarProfundo(valor[clave], vistos);
  }

  return copia;
}

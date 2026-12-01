export function agruparPor(items, obtenerClave) {
  return items.reduce((grupos, item) => {
    const clave = obtenerClave(item);

    if (!Object.prototype.hasOwnProperty.call(grupos, clave)) {
      grupos[clave] = [];
    }

    grupos[clave].push(item);
    return grupos;
  }, {});
}

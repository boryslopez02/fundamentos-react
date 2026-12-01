export function aplanar(array, profundidad = 1) {
  if (profundidad <= 0) {
    return array.slice();
  }

  return array.reduce((resultado, elemento) => {
    if (Array.isArray(elemento)) {
      resultado.push(...aplanar(elemento, profundidad - 1));
    } else {
      resultado.push(elemento);
    }
    return resultado;
  }, []);
}

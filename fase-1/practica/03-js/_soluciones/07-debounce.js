export function debounce(fn, espera) {
  let temporizador;

  return function (...args) {
    const contexto = this;
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      fn.apply(contexto, args);
    }, espera);
  };
}

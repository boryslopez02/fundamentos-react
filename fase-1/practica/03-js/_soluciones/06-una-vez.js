export function unaVez(fn) {
  let ejecutada = false;
  let resultado;

  return function (...args) {
    if (!ejecutada) {
      resultado = fn.apply(this, args);
      ejecutada = true;
    }
    return resultado;
  };
}

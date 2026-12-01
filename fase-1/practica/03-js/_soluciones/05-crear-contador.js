export function crearContador(inicial = 0) {
  let valor = inicial;

  return {
    incrementar() {
      valor += 1;
      return valor;
    },
    decrementar() {
      valor -= 1;
      return valor;
    },
    valor() {
      return valor;
    },
  };
}

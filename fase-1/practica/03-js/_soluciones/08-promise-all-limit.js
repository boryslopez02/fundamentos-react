export function promiseAllLimit(tareas, limite) {
  if (!Number.isInteger(limite) || limite < 1) {
    throw new RangeError("El límite debe ser un entero mayor o igual que 1");
  }

  return new Promise((resolve, reject) => {
    const resultados = new Array(tareas.length);
    let siguiente = 0;
    let completadas = 0;
    let activas = 0;
    let rechazada = false;

    if (tareas.length === 0) {
      resolve([]);
      return;
    }

    const lanzar = () => {
      if (rechazada) return;

      while (activas < limite && siguiente < tareas.length) {
        const indice = siguiente;
        siguiente += 1;
        activas += 1;

        Promise.resolve()
          .then(() => tareas[indice]())
          .then(
            (valor) => {
              resultados[indice] = valor;
              activas -= 1;
              completadas += 1;

              if (completadas === tareas.length) {
                resolve(resultados);
              } else {
                lanzar();
              }
            },
            (error) => {
              rechazada = true;
              reject(error);
            },
          );
      }
    };

    lanzar();
  });
}

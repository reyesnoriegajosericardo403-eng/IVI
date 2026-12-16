// Portadas de los 9 puertos: el barquito navega por la carta del puerto anterior al de este tema, la cámara lo sigue y el
// puerto se resalta (relleno turquesa, contorno blanco y pulsos). La tarjeta muestra las partes del tema.
import { portCover } from './m6.js';
import { lbOff } from './common.js';

const SUB = {
  m01: 'La meta es el destino: sin ella no hay ruta, ni barco, ni provisiones.',
  p01: 'Qué barco tienes y qué tan bien navegas antes de salir a mar abierto.',
  d01: 'La bitácora que dice si la travesía sigue rumbo a la meta.',
  f01: 'No sólo cuánto ganó: cuánto riesgo tomó para lograrlo.',
  v01: '¿Ganarle al mercado o copiarlo? Más de veinte años de datos.',
  x01: 'No es sentido común: es un resultado matemático con premio Nobel.',
  k01: 'Cuánto lastre y cuánta vela lleva el barco.',
  c01: 'La diversificación en el tiempo: misma aportación, cada mes.',
  r01: 'Definir la mezcla es el punto de partida; rebalancear la mantiene.',
};
const cover = (id) => ({
  build(ctx, t, S) {
    const r = portCover(ctx, t, S, { sub: SUB[id] });
    t = ctx.stop(r.ready);
    lbOff(ctx, t);
    return t + 0.05;
  },
});
export default Object.fromEntries(Object.keys(SUB).map((k) => [k, cover(k)]));

// Sectores de la ciudad de la economía (clasificación GICS que usa el documento, Parte 4).
// grp: c = cíclico · s = sensible (híbrido) · d = defensivo
// el = elasticidad de las ventas al PIB (cíclicos > 1, defensivos < 1) · sp = r − g (prima de valuación: menor = flujos
// más lejanos, más sensible a tasas) · pp = poder de fijación de precios (0–1) · lev = apalancamiento (0–1)
// oil = exposición al petróleo (+ gana, − pierde) · nim = beneficio por margen de interés al subir tasas (financieras)
// Valores ilustrativos para el simulador: muestran el orden de magnitud y quién sufre más o menos, no un pronóstico.
export const SECTORS = [
  { k: 'disc', tag: 'Discrec.', name: 'Consumo discrecional', short: 'Discrecional', grp: 'c', col: '#E8632F', el: 2.2, sp: 5.0, pp: 0.45, lev: 0.45, oil: -0.30 },
  { k: 'ind', tag: 'Industria', name: 'Industriales', short: 'Industriales', grp: 'c', col: '#F2A33A', el: 1.9, sp: 6.0, pp: 0.5, lev: 0.5, oil: -0.25 },
  { k: 'fin', tag: 'Financ.', name: 'Financieras', short: 'Financieras', grp: 'c', col: '#D9A441', el: 1.7, sp: 7.5, pp: 0.5, lev: 0.2, oil: 0, nim: 0.9 },
  { k: 'mat', tag: 'Materiales', name: 'Materiales', short: 'Materiales', grp: 'c', col: '#C2416B', el: 1.8, sp: 7.0, pp: 0.55, lev: 0.5, oil: 0.2 },
  { k: 'tec', tag: 'Tecnología', name: 'Tecnología', short: 'Tecnología', grp: 's', col: '#5B4BC4', el: 1.6, sp: 4.0, pp: 0.6, lev: 0.15, oil: -0.05 },
  { k: 'com', tag: 'Comunic.', name: 'Comunicaciones', short: 'Comunicaciones', grp: 's', col: '#3FA9F5', el: 1.1, sp: 5.5, pp: 0.6, lev: 0.55, oil: -0.05 },
  { k: 'ene', tag: 'Energía', name: 'Energía', short: 'Energía', grp: 's', col: '#6B7F99', el: 1.2, sp: 9.0, pp: 0.8, lev: 0.4, oil: 1.0 },
  { k: 'bas', tag: 'Básico', name: 'Consumo básico', short: 'Consumo básico', grp: 'd', col: '#2E9E7A', el: 0.4, sp: 6.0, pp: 0.75, lev: 0.35, oil: -0.15 },
  { k: 'sal', tag: 'Salud', name: 'Salud', short: 'Salud', grp: 'd', col: '#1E9FB0', el: 0.3, sp: 5.5, pp: 0.7, lev: 0.3, oil: -0.05 },
  { k: 'ser', tag: 'Serv. púb.', name: 'Servicios públicos', short: 'Servicios públicos', grp: 'd', col: '#2F8FD8', el: 0.3, sp: 6.5, pp: 0.6, lev: 0.9, oil: -0.10 },
];
export const GRP = { c: { name: 'Cíclicos', col: '#E8632F' }, s: { name: 'Sensibles', col: '#7B5BD6' }, d: { name: 'Defensivos', col: '#2E9E7A' } };

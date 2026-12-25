export function inverter(conjunto, i) {
  if (conjunto.has(i)) conjunto.delete(i);
  else conjunto.add(i);
}

export function luzes(lado, toques) {
  const estado = Array(lado*lado).fill(true);
  function mudar(i) { estado[i] = !estado[i]; }
  for (const i of toques) {
    mudar(i);
    if (i % lado) mudar(i-1);
    if (i % lado < lado-1) mudar(i+1);
    if (i >= lado) mudar(i-lado);
    if (i + lado < estado.length) mudar(i+lado);
  }
  return estado;
}

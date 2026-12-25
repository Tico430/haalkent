export function buscar(largura, altura, paredes, inicio, fim) {
  const fila = [inicio], anterior = new Map([[inicio, null]]);
  const visitados = [];
  for (const i of fila) {
    visitados.push(i);
    if (i === fim) break;
    const vizinhos = [i-largura,i+largura];
    if (i%largura) vizinhos.push(i-1);
    if (i%largura < largura-1) vizinhos.push(i+1);
    for (const v of vizinhos) {
      if (v < 0 || v >= largura*altura || paredes.has(v) || anterior.has(v)) continue;
      anterior.set(v, i);
      fila.push(v);
    }
  }
  const rota = [];
  if (anterior.has(fim)) {
    for (let v = fim; v !== null; v = anterior.get(v)) rota.push(v);
  }
  return { rota:rota.reverse(), visitados };
}

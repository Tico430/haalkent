// Uma fila visita somente os vizinhos de mesma cor, sem atravessar a borda.
export function preencher(arte, inicio, cor) {
  const antes = arte[inicio];
  if (antes === cor) return;
  const fila = [inicio];
  for (const i of fila) {
    if (arte[i] !== antes) continue;
    arte[i] = cor;
    if (i % 16 > 0) fila.push(i - 1);
    if (i % 16 < 15) fila.push(i + 1);
    if (i >= 16) fila.push(i - 16);
    if (i < 240) fila.push(i + 16);
  }
}

export function segmento(de, ate) {
  const x = de % 16, y = Math.floor(de / 16);
  const dx = ate % 16 - x, dy = Math.floor(ate / 16) - y;
  const n = Math.max(1, Math.abs(dx), Math.abs(dy));
  return Array.from({length:n+1}, (_, i) =>
    Math.round(x + dx*i/n) + 16*Math.round(y + dy*i/n));
}

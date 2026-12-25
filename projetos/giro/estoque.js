export function saldo(atual, delta) {
  const resultado = atual + delta;
  return Number.isSafeInteger(resultado) && resultado >= 0 && resultado <= 999999 ? resultado : null;
}

export function csv(pecas) {
  const linhas = ['Componente;Unidades;Mínimo'];
  for (const p of pecas) {
    // Evita que um nome seja interpretado como fórmula em uma planilha.
    const nome = p.nome.replace(/^[=+@\-\t\r]/, "'$&").replaceAll('"','""');
    linhas.push(`"${nome}";${p.qtd};${p.min}`);
  }
  return '\uFEFF' + linhas.join('\r\n');
}

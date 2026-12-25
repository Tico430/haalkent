function detectar(texto) {
  const contagem = {',':0, ';':0, '\t':0};
  let aspas = false;
  for (const c of texto) {
    if (c === '"') aspas = !aspas;
    if (!aspas && /[\r\n]/.test(c)) break;
    if (!aspas && c in contagem) contagem[c]++;
  }
  return Object.keys(contagem).sort((a,b)=>contagem[b]-contagem[a])[0];
}

export function lerCSV(texto, separador) {
  texto = texto.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  separador ||= detectar(texto);
  const linhas = [];
  let linha = [], campo = '', aspas = false, fechou = false;
  for (let i = 0; i <= texto.length; i++) {
    const c = texto[i] ?? '\n';
    if (aspas) {
      if (c !== '"') campo += c;
      else if (texto[i+1] === '"') { campo += '"'; i++; }
      else { aspas = false; fechou = true; }
    } else if (c === separador || c === '\n') {
      if (c === '\n' && !linha.length && !campo && !fechou) continue;
      linha.push(campo);
      if (linha.length > 100) throw new Error('Limite de 100 colunas.');
      campo = '';
      fechou = false;
      if (c === '\n') {
        if (linhas.length && linha.length !== linhas[0].length) {
          throw new Error('Número de colunas diferente no registro ' + (linhas.length+1) + '.');
        }
        linhas.push(linha);
        if (linhas.length > 50001) throw new Error('Limite de 50 mil registros.');
        linha = [];
      }
    } else if (fechou || (c === '"' && campo)) throw new Error('Aspas fora do lugar.');
    else if (c === '"') aspas = true;
    else campo += c;
  }
  if (aspas) throw new Error('Um campo ficou com aspas abertas.');
  if (!linhas.length) throw new Error('O arquivo está vazio.');
  return linhas;
}

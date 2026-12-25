export const $ = seletor => document.querySelector(seletor);

export function criar(tag, texto, classe) {
  const no = document.createElement(tag);
  if (texto !== undefined) no.textContent = texto;
  if (classe) no.className = classe;
  return no;
}

export function botao(texto, acao, classe) {
  const b = criar('button', texto, classe);
  b.type = 'button';
  b.addEventListener('click', acao);
  return b;
}

let tempo;
export function avisar(mensagem) {
  const aviso = $('#aviso');
  aviso.textContent = mensagem;
  clearTimeout(tempo);
  tempo = setTimeout(() => aviso.textContent = '', 3500);
}

// Cada projeto usa sua própria chave. A demo também funciona em memória.
export function dadosLocais(chave, inicial) {
  const id = 'francisco.' + chave;
  let dados;
  try {
    dados = JSON.parse(localStorage.getItem(id));
  } catch {
    avisar('Armazenamento indisponível. As mudanças valem só nesta aba.');
  }
  dados ??= structuredClone(inicial);
  function salvar() {
    try {
      localStorage.setItem(id, JSON.stringify(dados));
    } catch {
      avisar('Não foi possível salvar. Mantenha a aba aberta.');
    }
  }
  return { dados, salvar };
}

export function normalizar(texto) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

export function baixar(nome, conteudo, tipo) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  link.download = nome;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

export async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    avisar('Copiado!');
  } catch {
    window.prompt('Copie o texto abaixo', texto);
  }
}

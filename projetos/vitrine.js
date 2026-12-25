import { $, normalizar } from './base.js';
import { computador } from './desenho.js';

const filtros = [...$('#filtros').children];
const projetos = [...document.querySelectorAll('article')];
let categoria = '';

function filtrar() {
  const busca = normalizar($('input').value);
  let visiveis = 0;
  for (const card of projetos) {
    const grupo = card.dataset.grupo;
    const conteudo = normalizar(card.querySelector('.info').textContent + ' ' + grupo);
    card.hidden = Boolean(categoria && categoria !== grupo) || !conteudo.includes(busca);
    if (!card.hidden) visiveis++;
  }
  $('#vazio').hidden = visiveis > 0;
}
for (const botao of filtros) {
  botao.onclick = () => {
    categoria = botao === filtros[0] ? '' : botao.textContent;
    for (const f of filtros) f.setAttribute('aria-pressed',f === botao);
    filtrar();
  };
}
$('input').oninput = filtrar;
window.addEventListener('pageshow', filtrar);

for (const link of document.querySelectorAll('[data-cmd]')) {
  link.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    $('dialog h2').textContent = link.firstChild.textContent;
    $('dialog code').textContent = link.dataset.cmd;
    $('#passo').textContent = link.dataset.nota;
    $('#repo').href = link.href;
    $('#copiar').textContent = 'Copiar comando';
    $('dialog').showModal();
  };
}
$('#fechar').onclick = () => $('dialog').close();
$('#copiar').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('dialog code').textContent);
    $('#copiar').textContent = 'Copiado!';
  } catch {
    window.getSelection().selectAllChildren($('dialog code'));
    $('#copiar').textContent = 'Texto selecionado';
  }
};
computador($('canvas'));

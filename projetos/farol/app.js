import { $, botao, dadosLocais } from '../base.js';
import { luzes, inverter } from './mapa.js';

const {dados:recordes, salvar} = dadosLocais('farol',{});
let lado = 4, jogadas, pendentes, mapa;
const niveis = [...$('#niveis').children];

function renderizar() {
  const estado = luzes(lado,pendentes);
  const venceu = estado.every(Boolean);
  if (venceu && (!recordes[lado] || jogadas.length < recordes[lado])) {
    recordes[lado] = jogadas.length;
    salvar();
  }
  $('#passos').textContent = jogadas.length;
  $('#recorde').textContent = recordes[lado] || '—';
  $('#voltar').disabled = !jogadas.length;
  $('#dica').disabled = venceu;
  $('output').textContent = venceu ? 'Cais iluminado! Mapa concluído.' : estado.filter(Boolean).length + ' de ' + estado.length + ' acesas';
  [...$('#cais').children].forEach((b,i) => {
    b.setAttribute('aria-pressed',estado[i]);
    b.classList.remove('dica');
    b.disabled = venceu;
  });
}
function reiniciar() {
  jogadas = [];
  pendentes = new Set(mapa);
  renderizar();
}
function novo(exemplo = false) {
  niveis.forEach((b,i) => b.setAttribute('aria-pressed', i+3 === lado));
  const tabuleiro = $('#cais');
  tabuleiro.replaceChildren();
  tabuleiro.style.gridTemplateColumns = 'repeat(' + lado + ',1fr)';
  for (let i = 0; i < lado*lado; i++) {
    const luz = botao('',() => {
      inverter(pendentes,i);
      jogadas.push(i);
      renderizar();
    });
    luz.setAttribute('aria-label', `Luz ${Math.floor(i/lado)+1}, ${i%lado+1}`);
    tabuleiro.append(luz);
  }
  // Parte da solução e aplica toques reversíveis. Assim todo mapa tem saída.
  mapa = exemplo ? [0,5,8,11,14] : [];
  if (!exemplo) {
    for (let i=0;i<lado*lado;i++) if (Math.random() < .36) mapa.push(i);
    if (luzes(lado,mapa).every(Boolean)) mapa = [0,lado+1];
  }
  reiniciar();
}
niveis.forEach((b,i) => b.onclick = () => { lado = i+3; novo(); });
$('#voltar').onclick = () => { inverter(pendentes,jogadas.pop()); renderizar(); };
$('#dica').onclick = () => $('#cais').children[pendentes.values().next().value].classList.add('dica');
$('#reiniciar').onclick = reiniciar;
$('#novo').onclick = () => novo();
novo(true);

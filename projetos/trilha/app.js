import { $, botao } from '../base.js';
import { buscar } from './busca.js';

const largura = 17, altura = 12;
const casas = [], modos = [...$('#modo').children];
let inicio, fim, paredes, modo = 0, timer;

function limparRota() {
  clearInterval(timer);
  $('output').textContent = '';
  casas.forEach((b,i) => {
    let tipo = paredes.has(i) ? 'parede' : '';
    if (i === inicio) tipo = 'ponta';
    if (i === fim) tipo = 'ponta fim';
    b.className = tipo;
    b.textContent = i === inicio ? 'A' : i === fim ? 'B' : '';
    b.setAttribute('aria-label', `Linha ${1+Math.floor(i/largura)}, coluna ${1+i%largura}, ${b.textContent || tipo || 'livre'}`);
  });
}
function mapa(exemplo) {
  inicio = 35;
  fim = 168;
  paredes = new Set();
  if (exemplo) {
    for (let y=0; y<altura; y++) {
      if (y < 9) paredes.add(y*largura+4);
      if (y > 2) paredes.add(y*largura+9);
      if (y < 7) paredes.add(y*largura+13);
    }
    for (const i of [87,88,89,94,95,96,116,117,144,181,182]) paredes.add(i);
  }
  limparRota();
}
function editar(i) {
  if (i === inicio || i === fim) return;
  if (modo === 0 && !paredes.has(i)) paredes.add(i);
  else paredes.delete(i);
  if (modo === 1) inicio = i;
  if (modo === 2) fim = i;
  limparRota();
}
function resolver(animar) {
  limparRota();
  const {rota, visitados} = buscar(largura,altura,paredes,inicio,fim);
  let pos = 0;
  function avancar() {
    for (let j=0; j<(animar ? 3 : visitados.length) && pos<visitados.length; j++,pos++) {
      const i = visitados[pos];
      if (i !== inicio && i !== fim) casas[i].className = 'visitado';
    }
    if (pos === visitados.length) {
      clearInterval(timer);
      for (const i of rota.slice(1,-1)) casas[i].className = 'rota';
      $('output').textContent = rota.length ? `${rota.length-1} passos · ${pos} casas visitadas` : 'Sem saída. Remova uma parede.';
    }
  }
  if (animar) timer = setInterval(avancar,24);
  else avancar();
}
for (let i=0;i<largura*altura;i++) {
  const casa = botao('',() => editar(i));
  casas.push(casa);
  $('#mapa').append(casa);
}
modos.forEach((b,i) => b.onclick = () => {
  modo = i;
  modos.forEach((el,j) => el.setAttribute('aria-pressed',i === j));
});
$('#exemplo').onclick = () => mapa(true);
$('#limpar').onclick = () => mapa(false);
$('#resolver').onclick = () => resolver(!matchMedia('(prefers-reduced-motion: reduce)').matches);
mapa(true);
resolver(false);

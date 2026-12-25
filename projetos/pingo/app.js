import { $, botao, dadosLocais } from '../base.js';
import { preencher, segmento } from './pintura.js';

const cores = ['#241928','#fff6df','#ffcf4f','#ffad3b','#f07138',
  '#53cf88','#15836e','#f58999','#e9465c','#9d3c65',
  '#88e0ef','#3e95ea','#333bb3','#966edd','#dcb4ff'];
const pato = [
  '................',
  '........555..55.',
  '.........65555..',
  '........000000..',
  '.......02222220.',
  '......022122220.',
  '......022220220.',
  '......0227204440',
  '..00..022224440.',
  '.0220022222200..',
  '.0222222222220..',
  '.0322333222220..',
  '..033222222230..',
  '...0033333300...',
  '.....000000.....',
  '................'
].join('').split('').map(c => cores[c] || '');

const {dados, salvar} = dadosLocais('pingo', {arte:pato});
const tela = $('canvas');
const ctx = tela.getContext('2d');
const anteriores = [], futuros = [];
const ferramentas = [...$('#ferramentas').children];
let modo = 0, ultimo = null, cursor = 0;

function desenhar() {
  ctx.clearRect(0,0,512,512);
  dados.arte.forEach((cor, i) => {
    const x = i%16*32, y = Math.floor(i/16)*32;
    if (cor) {
      ctx.fillStyle = cor;
      ctx.fillRect(x,y,32,32);
    }
    if ($('#linhas').checked) {
      ctx.strokeStyle = '#1112';
      ctx.strokeRect(x+.5,y+.5,32,32);
    }
  });
  if (tela.matches(':focus-visible')) {
    ctx.strokeStyle = '#fff';
    ctx.strokeRect(cursor%16*32+2,Math.floor(cursor/16)*32+2,28,28);
  }
  $('#desfazer').disabled = !anteriores.length;
  $('#refazer').disabled = !futuros.length;
}

function iniciar() {
  anteriores.push(dados.arte.slice());
  if (anteriores.length > 50) anteriores.shift();
  futuros.length = 0;
}
function trocar(origem, destino) {
  if (!origem.length) return;
  destino.push(dados.arte);
  dados.arte = origem.pop();
  salvar();
  desenhar();
}
function pintar(i) {
  const cor = modo === 2 ? '' : $('#cor').value;
  if (modo === 1) preencher(dados.arte, i, cor);
  else for (const p of segmento(ultimo ?? i, i)) dados.arte[p] = cor;
  desenhar();
}
function casa(e) {
  const r = tela.getBoundingClientRect();
  const pos = valor => Math.max(0, Math.min(15, Math.floor(valor*16)));
  return pos((e.clientX-r.left)/r.width) + 16*pos((e.clientY-r.top)/r.height);
}
tela.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return;
  tela.setPointerCapture(e.pointerId);
  iniciar();
  ultimo = casa(e);
  pintar(ultimo);
};
tela.onpointermove = e => {
  if (ultimo === null || !e.isPrimary || modo === 1) return;
  const proximo = casa(e);
  if (proximo !== ultimo) pintar(proximo);
  ultimo = proximo;
};
tela.onlostpointercapture = () => { ultimo = null; salvar(); };
tela.onfocus = tela.onblur = desenhar;
tela.onkeydown = e => {
  const passos = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-16, ArrowDown:16};
  if (e.key === ' ') {
    iniciar();
    pintar(cursor);
    salvar();
  } else if (passos[e.key]) {
    cursor = Math.min(255, Math.max(0, cursor + passos[e.key]));
    desenhar();
  } else return;
  e.preventDefault();
};

function ferramenta(i) {
  modo = i;
  ferramentas.forEach((b,j) => b.setAttribute('aria-pressed', j === i));
}
ferramentas.forEach((b,i) => b.onclick = () => ferramenta(i));
function selecionarCor() {
  if (modo === 2) ferramenta(0);
  [...$('#paleta').children].forEach(b =>
    b.setAttribute('aria-pressed', b.title === $('#cor').value));
}
for (const cor of cores) {
  const b = botao('', () => { $('#cor').value = cor; selecionarCor(); });
  b.style.background = cor;
  b.title = cor;
  b.setAttribute('aria-label', 'Usar ' + cor);
  $('#paleta').append(b);
}
$('#cor').oninput = selecionarCor;
$('#linhas').onchange = desenhar;
$('#desfazer').onclick = () => trocar(anteriores, futuros);
$('#refazer').onclick = () => trocar(futuros, anteriores);
function substituir(arte) {
  iniciar();
  dados.arte = arte;
  salvar();
  desenhar();
}
$('#limpar').onclick = () => substituir(Array(256).fill(''));
$('#modelo').onclick = () => substituir(pato.slice());
$('#png').onclick = () => {
  const limpo = document.createElement('canvas');
  limpo.width = limpo.height = 512;
  const c = limpo.getContext('2d');
  dados.arte.forEach((cor,i) => {
    if (!cor) return;
    c.fillStyle = cor;
    c.fillRect(i%16*32, Math.floor(i/16)*32,32,32);
  });
  const link = document.createElement('a');
  link.download = 'pingo.png';
  link.href = limpo.toDataURL();
  link.click();
};
selecionarCor();
desenhar();

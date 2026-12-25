import { $, botao, criar, dadosLocais, normalizar, baixar } from '../base.js';
import { saldo, csv } from './estoque.js';

const {dados, salvar} = dadosLocais('giro', {
  pecas: [
    {nome:'Cabo HDMI',qtd:16,min:6},
    {nome:'Adaptador USB-C',qtd:3,min:8},
    {nome:'Teclado USB',qtd:9,min:5},
    {nome:'SSD 480 GB',qtd:2,min:4}
  ],
  historico:[]
});
const dialogo = $('dialog');
let peca, tipo;
function abrir(item, acao) {
  peca = item;
  tipo = acao;
  $('dialog h2').textContent = acao;
  $('#nome').value = item?.nome ?? '';
  $('#minimo').value = item?.min ?? 5;
  $('#nome').disabled = $('#minimo').disabled = !!item;
  $('#quantidade').min = item ? 1 : 0;
  $('#quantidade').value = item ? 1 : 0;
  $('[role=alert]').textContent = '';
  dialogo.showModal();
}
$('form').onsubmit = e => {
  e.preventDefault();
  const nome = $('#nome').value.trim();
  const qtd = Number($('#quantidade').value);
  const erro = $('[role=alert]');
  if (!nome) return erro.textContent = 'Informe o nome da peça.';
  if (!peca && dados.pecas.some(p => normalizar(p.nome) === normalizar(nome))) {
    return erro.textContent = 'Este componente já existe.';
  }
  const delta = tipo === 'Saída' ? -qtd : qtd;
  const total = saldo(peca?.qtd ?? 0, delta);
  if (total === null) return erro.textContent = 'Quantidade inválida ou saldo insuficiente.';
  if (peca) peca.qtd = total;
  else dados.pecas.push({nome, qtd:total, min:Number($('#minimo').value)});
  dados.historico.unshift({nome, tipo, qtd, hora:new Date().toLocaleString('pt-BR')});
  dados.historico.length = Math.min(50,dados.historico.length);
  salvar();
  dialogo.close();
  renderizar();
};
function renderizar() {
  const total = dados.pecas.reduce((s,p)=>s+p.qtd,0);
  const baixos = dados.pecas.filter(p => p.qtd < p.min);
  $('#placar').replaceChildren();
  for (const [titulo,n] of [['Itens',dados.pecas.length],['Unidades',total],['A repor',baixos.length]]) {
    const p = criar('p',titulo);
    p.append(criar('b',n.toLocaleString('pt-BR')));
    $('#placar').append(p);
  }
  const lista = $('#reposicao').checked ? baixos : dados.pecas;
  const termo = normalizar($('#busca').value);
  const tbody = $('tbody');
  tbody.replaceChildren();
  for (const p of lista.filter(p=>normalizar(p.nome).includes(termo))) {
    const linha = tbody.insertRow();
    for (const dado of [p.nome,p.qtd,p.min]) linha.insertCell().textContent = dado;
    const baixo = p.qtd < p.min;
    linha.insertCell().append(criar('span',baixo ? 'Repor' : 'Em dia', baixo ? 'baixo' : ''));
    linha.insertCell().append(botao('+ Entrada',()=>abrir(p,'Entrada')), botao('− Saída',()=>abrir(p,'Saída')));
  }
  if (!tbody.rows.length) {
    const vazio = tbody.insertRow().insertCell();
    vazio.colSpan = 5;
    vazio.textContent = 'Nenhum item encontrado.';
  }
  const historico = $('#historico');
  historico.replaceChildren();
  if (!dados.historico.length) historico.append(criar('li','Os primeiros itens são exemplos. Registre uma entrada ou saída para começar.'));
  for (const m of dados.historico) {
    const li = criar('li', `${m.tipo} · ${m.nome} × ${m.qtd}`, 'entre');
    li.append(criar('small',m.hora));
    historico.append(li);
  }
}
$('#novo').onclick = () => abrir(null,'Cadastro');
$('#cancelar').onclick = () => dialogo.close();
$('#busca').oninput = $('#reposicao').onchange = renderizar;
$('#exportar').onclick = () => baixar('estoque.csv',csv(dados.pecas),'text/csv;charset=utf-8');
renderizar();

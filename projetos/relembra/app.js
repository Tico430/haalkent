import { $, criar, botao, dadosLocais } from '../base.js';
const {dados, salvar} = dadosLocais('relembra',{
  cartas:[
    ['O que uma chave estrangeira garante?', 'Que o valor não nulo de uma coluna corresponda a uma chave da tabela referenciada.'],
    ['Qual é a diferença entre map e filter?', 'map transforma cada elemento. filter seleciona os elementos que passam em uma condição.'],
    ['Para que serve o atributo alt de uma imagem?', 'Fornece uma alternativa em texto. Use alt vazio para imagens apenas decorativas.'],
    ['O que faz um INNER JOIN?', 'Devolve os pares de linhas das duas tabelas que satisfazem a condição de junção.'],
    ['Como remover espaços nas pontas de uma string em Python?', 'Use o método strip().']
  ],
  fila:[0,1,2,3,4]
});
let edicao = null, aberta = false;
function mostrar() {
  const total = dados.cartas.length;
  const feitos = total - dados.fila.length;
  const atual = dados.cartas[dados.fila[0]];
  $('progress').max = total || 1;
  $('progress').value = feitos;
  $('#progresso').textContent = `${feitos} de ${total} cartões concluídos`;
  $('small').textContent = atual ? (aberta ? 'Resposta' : 'Pergunta') : '';
  $('#carta h2').textContent = atual ? atual[0] : total ? 'Rodada concluída!' : 'Crie seu primeiro cartão';
  $('#resposta').textContent = atual && aberta ? atual[1] : '';
  $('#virar').hidden = !atual || aberta;
  $('#rever').hidden = $('#acertei').hidden = !atual || !aberta;
  $('#reiniciar').disabled = !total;
  $('ul').replaceChildren();
  dados.cartas.forEach(([pergunta],i) => {
    const li = criar('li',pergunta,'entre');
    const grupo = criar('div','','linha');
    grupo.append(botao('Editar',()=>editar(i)),botao('Excluir',()=>{
      if (!confirm('Apagar o cartão?')) return;
      dados.cartas.splice(i,1);
      dados.fila = dados.fila.filter(n=>n!==i).map(n=>n>i ? n-1 : n);
      atualizar();
    }));
    li.append(grupo);
    $('ul').append(li);
  });
}
function atualizar() { aberta = false; salvar(); mostrar(); }
function editar(i) {
  edicao = i;
  const [frente,verso] = dados.cartas[i] || ['',''];
  $('#frente').value = frente;
  $('#verso').value = verso;
  $('dialog').showModal();
}
$('#virar').onclick = () => { aberta = true; mostrar(); };
$('#rever').onclick = () => { dados.fila.push(dados.fila.shift()); atualizar(); };
$('#acertei').onclick = () => { dados.fila.shift(); atualizar(); };
$('#reiniciar').onclick = () => { dados.fila = dados.cartas.map((_,i)=>i); atualizar(); };
$('#novo').onclick = () => editar(null);
$('#cancelar').onclick = () => $('dialog').close();
$('form').onsubmit = e => {
  e.preventDefault();
  const frente = $('#frente').value.trim(), verso = $('#verso').value.trim();
  if (!frente || !verso) return (!frente ? $('#frente') : $('#verso')).focus();
  const i = edicao ?? dados.cartas.length;
  dados.cartas[i] = [frente,verso];
  if (!dados.fila.includes(i)) dados.fila.push(i);
  $('dialog').close();
  atualizar();
};
mostrar();

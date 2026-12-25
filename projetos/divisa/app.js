import { $, criar, botao, avisar, dadosLocais, copiar, normalizar } from '../base.js';
import { centavos, dividir } from './conta.js';
const {dados, salvar} = dadosLocais('divisa',{
  pessoas:['Ana','Leo','Bia','Ivo'],
  gastos:[{quem:'Leo',nome:'Transporte',valor:9600},{quem:'Ana',nome:'Ingressos',valor:12800},{quem:'Ivo',nome:'Lanche',valor:3610}]
});
const reais = n => (n/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function renderizar() {
  const {pessoas,gastos} = dados;
  $('#nomes').replaceChildren();
  $('select').replaceChildren();
  for (const nome of pessoas) {
    $('select').add(new Option(nome,nome));
    const b = botao(nome + ' ×',() => {
      if (gastos.some(g => g.quem === nome)) return avisar('Exclua as despesas dessa pessoa antes.');
      pessoas.splice(pessoas.indexOf(nome),1);
      atualizar();
    });
    b.title = 'Remover ' + nome;
    $('#nomes').append(b);
  }
  $('#gasto button').disabled = pessoas.length < 2;
  $('ul').replaceChildren();
  gastos.forEach((g,i) => {
    const li = criar('li',g.nome,'entre');
    const info = criar('span',reais(g.valor),'linha');
    info.append(criar('small',g.quem),botao('Excluir',()=>{ gastos.splice(i,1); atualizar(); }));
    li.append(info);
    $('ul').append(li);
  });
  if (!gastos.length) $('ul').append(criar('li','Nenhuma despesa.','entre'));
  const {total, acertos} = dividir(pessoas,gastos);
  $('strong').textContent = reais(total);
  $('#media').textContent = pessoas.length < 2 ? 'Inclua pelo menos duas pessoas.' :
    `${pessoas.length} pessoas · média de ${reais(Math.round(total/pessoas.length))} por pessoa`;
  $('#acerto').replaceChildren();
  for (const a of acertos) {
    const div = criar('div',a.de + ' paga a ' + a.para,'entre');
    div.append(criar('b',reais(a.valor)));
    $('#acerto').append(div);
  }
  if (gastos.length && !acertos.length) $('#acerto').textContent = 'Tudo acertado.';
  $('#copiar').disabled = !acertos.length;
  $('#copiar').onclick = () => copiar(acertos.map(a=>a.de+' paga '+reais(a.valor)+' a '+a.para).join('\n'));
}
function atualizar() { salvar(); renderizar(); }
$('#pessoas').onsubmit = e => {
  e.preventDefault();
  const nome = $('#pessoa').value.trim();
  if (!nome || dados.pessoas.some(p => normalizar(p) === normalizar(nome))) return avisar('Digite um nome diferente.');
  dados.pessoas.push(nome);
  e.target.reset();
  atualizar();
};
$('#gasto').onsubmit = e => {
  e.preventDefault();
  const valor = centavos($('#valor').value), nome = $('#descricao').value.trim();
  if (!valor || !nome) return avisar('Confira a descrição e o valor, por exemplo 12,50.');
  dados.gastos.push({quem:$('select').value,nome,valor});
  e.target.reset();
  atualizar();
};
$('#limpar').onclick = () => {
  if (!confirm('Apagar pessoas e despesas deste grupo?')) return;
  dados.gastos = [];
  dados.pessoas = [];
  document.querySelectorAll('form').forEach(f=>f.reset());
  atualizar();
};
renderizar();

import { $, criar, botao, dadosLocais } from '../base.js';
import { conflito, minutos } from './horario.js';
const data = $('#data');
const local = new Date();
const hoje = [local.getFullYear(),local.getMonth()+1,local.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const {dados, salvar} = dadosLocais('turno',[
  {dia:hoje,sala:'Lab A',titulo:'Programação web',inicio:'08:00',fim:'10:00'},
  {dia:hoje,sala:'Lab B',titulo:'Projeto integrador',inicio:'10:30',fim:'13:00'},
  {dia:hoje,sala:'Lab A',titulo:'Banco de dados',inicio:'14:00',fim:'17:30'},
  {dia:hoje,sala:'Auditório',titulo:'Mostra de projetos',inicio:'16:00',fim:'19:00'}
]);
salvar();
function listar() {
  if (!data.validity.valid) return;
  const dia = data.value;
  $('[role=alert]').textContent = '';
  $('#dia').textContent = new Date(dia+'T12:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
  const lista = dados.filter(r => r.dia === dia).sort((a,b)=>a.inicio.localeCompare(b.inicio));
  const grade = $('#grade');
  grade.replaceChildren();
  for (const sala of $('#sala').options) {
    const trilho = criar('div',sala.value,'trilho');
    const faixa = criar('div');
    for (const r of lista.filter(r=>r.sala === sala.value)) {
      const bloco = criar('span');
      bloco.style.left = (minutos(r.inicio)-480)/720*100 + '%';
      bloco.style.width = (minutos(r.fim)-minutos(r.inicio))/720*100 + '%';
      bloco.title = r.titulo + ' · ' + r.inicio + '–' + r.fim;
      faixa.append(bloco);
    }
    trilho.append(faixa);
    grade.append(trilho);
  }
  const escala = criar('div','','escala');
  for (const h of [8,11,14,17,20]) escala.append(criar('span',h+'h'));
  grade.append(escala);
  $('ul').replaceChildren();
  if (!lista.length) $('ul').append(criar('li','Dia livre.','entre'));
  for (const r of lista) {
    const li = criar('li','','entre');
    const div = criar('div');
    div.append(criar('b',r.inicio+' – '+r.fim+' · '+r.sala),criar('p',r.titulo));
    li.append(div,botao('Cancelar',()=>{
      if (!confirm('Cancelar esta reserva?')) return;
      dados.splice(dados.indexOf(r),1);
      salvar();
      listar();
    }));
    $('ul').append(li);
  }
}
$('form').onsubmit = e => {
  e.preventDefault();
  if (!data.reportValidity()) return;
  const r = {dia:data.value,sala:$('#sala').value,titulo:$('#atividade').value.trim(),inicio:$('#inicio').value,fim:$('#fim').value};
  const erro = $('[role=alert]');
  if (!r.titulo) return erro.textContent = 'Informe a atividade.';
  if (r.inicio >= r.fim) return erro.textContent = 'O fim precisa ser depois do início.';
  const outra = dados.find(item=>conflito(item,r));
  if (outra) return erro.textContent = `Sala ocupada das ${outra.inicio} às ${outra.fim}.`;
  dados.push(r);
  salvar();
  $('#atividade').value = '';
  listar();
};
data.onchange = listar;
$('#anterior').onclick = () => { data.stepDown(); listar(); };
$('#proximo').onclick = () => { data.stepUp(); listar(); };
$('#hoje').onclick = () => { data.value = hoje; listar(); };
$('#hoje').click();

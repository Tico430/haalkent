import { $, botao, criar, dadosLocais, normalizar } from '../base.js';

const etapas = ['Abertos', 'Em andamento', 'Resolvidos'];
const {dados, salvar} = dadosLocais('bancada', {
  proximo: 46,
  lista: [
    {id:45,titulo:'Projetor sem imagem',setor:'Sala 12',nivel:'Alta',etapa:0},
    {id:44,titulo:'Instalar editor de código',setor:'Laboratório',nivel:'Normal',etapa:0},
    {id:43,titulo:'Trocar teclado da recepção',setor:'Secretaria',nivel:'Baixa',etapa:0},
    {id:42,titulo:'Impressora fora da rede',setor:'Biblioteca',nivel:'Alta',etapa:1},
    {id:41,titulo:'Revisar cabos de vídeo',setor:'Auditório',nivel:'Normal',etapa:1},
    {id:40,titulo:'Configurar leitor de cartões',setor:'Portaria',nivel:'Normal',etapa:2}
  ]
});
let edicao = null;
function editar(item) {
  edicao = item;
  $('dialog h2').textContent = item ? 'Chamado #' + item.id : 'Novo chamado';
  $('#titulo').value = item?.titulo ?? '';
  $('#setor').value = item?.setor ?? '';
  $('#nivel').value = item?.nivel ?? 'Normal';
  $('#remover').hidden = !item;
  $('dialog').showModal();
}
function concluir() {
  salvar();
  $('dialog').close();
  renderizar();
}
$('form').onsubmit = e => {
  e.preventDefault();
  const titulo = $('#titulo').value.trim(), setor = $('#setor').value.trim();
  if (!titulo || !setor) return (!titulo ? $('#titulo') : $('#setor')).focus();
  const campos = { titulo, setor, nivel: $('#nivel').value };
  if (edicao) Object.assign(edicao, campos);
  else dados.lista.unshift({...campos, id:dados.proximo++, etapa:0});
  $('#busca').value = $('#filtro').value = '';
  concluir();
};
$('#novo').onclick = () => editar(null);
$('#cancelar').onclick = () => $('dialog').close();
$('#remover').onclick = () => {
  if (!confirm('Excluir este chamado?')) return;
  dados.lista = dados.lista.filter(item => item !== edicao);
  concluir();
};
function mover(item, etapa) {
  if (!item || item.etapa === etapa) return;
  item.etapa = etapa;
  salvar();
  renderizar();
}
function cartao(item) {
  const card = criar('article');
  card.draggable = true;
  card.ondragstart = e => e.dataTransfer.setData('text/plain', String(item.id));
  const topo = criar('div', '', 'entre');
  topo.append(criar('small', '#' + item.id), criar('span', item.nivel, 'nivel ' + item.nivel));
  const rodape = criar('div', '', 'entre');
  const menu = criar('select');
  menu.setAttribute('aria-label','Etapa de ' + item.titulo);
  etapas.forEach((nome,i) => menu.add(new Option(nome, i)));
  menu.value = item.etapa;
  menu.onchange = () => mover(item, Number(menu.value));
  rodape.append(criar('p',item.setor),menu);
  card.append(topo, botao(item.titulo, () => editar(item)), rodape);
  return card;
}
function renderizar() {
  const termo = normalizar($('#busca').value), filtro = $('#filtro').value;
  const visiveis = dados.lista.filter(t =>
    normalizar(t.titulo + ' ' + t.setor).includes(termo) && (!filtro || t.nivel === filtro));
  $('#quadro').replaceChildren();
  etapas.forEach((nome,i) => {
    const coluna = criar('section');
    const titulo = criar('h2',nome,'entre');
    const itens = visiveis.filter(t => t.etapa === i);
    titulo.append(criar('span',itens.length));
    coluna.append(titulo, ...itens.map(cartao));
    if (!itens.length) coluna.append(criar('p','Nenhum chamado.'));
    coluna.ondragover = e => { e.preventDefault(); coluna.classList.add('alvo'); };
    coluna.ondragleave = () => coluna.classList.remove('alvo');
    coluna.ondrop = e => {
      e.preventDefault();
      coluna.classList.remove('alvo');
      mover(dados.lista.find(t => t.id === Number(e.dataTransfer.getData('text/plain'))), i);
    };
    $('#quadro').append(coluna);
  });
}
$('#busca').oninput = $('#filtro').onchange = renderizar;
renderizar();

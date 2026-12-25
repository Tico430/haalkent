import { $, botao, criar, normalizar } from '../base.js';
import { lerCSV } from './csv.js';

const exemplo = `Oficina;Sala;Turno;Inscritos;Vagas
Desenho técnico;12;Manhã;14;20
Python;4;Tarde;25;25
Costura;9;Manhã;8;10
"Web, do zero";4;Noite;22;25
Eletrônica;18;Manhã;16;18
Animação;4;Manhã;17;25
Fotografia;1;Tarde;11;18
Marcenaria;2;Noite;7;12
Cinema;1;Noite;16;18
Design;12;Tarde;3;20
Tipografia;12;Noite;15;20`;
const busca = $('[type=search]');
const comparar = new Intl.Collator('pt-BR',{numeric:true, sensitivity:'base'});
const tamanho = 8;
let fonte, nome, colunas, linhas, pagina, ordem, sentido, versao = 0;

function abrir(texto, arquivo) {
  fonte = texto;
  nome = arquivo;
  $('#origem').textContent = nome;
  $('[role=alert]').textContent = busca.value = '';
  pagina = 0;
  ordem = -1;
  try {
    const sep = $('#separador').value;
    [colunas, ...linhas] = lerCSV(fonte, sep === 'tab' ? '\t' : sep);
  } catch (e) {
    colunas = linhas = [];
    $('[role=alert]').textContent = e.message;
  }
  renderizar();
}
function renderizar() {
  const frase = normalizar(busca.value);
  const filtro = linhas.filter(l => !frase || l.some(c => normalizar(c).includes(frase)));
  if (ordem !== -1) filtro.sort((a,b) => comparar.compare(a[ordem],b[ordem])*sentido);
  $('thead').replaceChildren();
  $('tbody').replaceChildren();
  const tr = $('thead').insertRow();
  colunas.forEach((nome,i) => {
    const th = criar('th');
    const seta = ordem !== i ? ' ↕' : sentido === 1 ? ' ↑' : ' ↓';
    th.append(botao((nome || 'Coluna '+(i+1)) + seta, () => {
      sentido = ordem === i ? -sentido : 1;
      ordem = i;
      pagina = 0;
      renderizar();
    }));
    if (ordem === i) th.setAttribute('aria-sort', sentido === 1 ? 'ascending' : 'descending');
    tr.append(th);
  });
  const de = pagina*tamanho;
  for (const linha of filtro.slice(de,de+tamanho)) {
    const tr = $('tbody').insertRow();
    for (const campo of linha) tr.insertCell().textContent = campo;
  }
  $('output').textContent = filtro.length
    ? `${de+1}–${Math.min(de+tamanho, filtro.length)} de ${filtro.length} registros` : 'Nenhum registro';
  $('#voltar').disabled = !pagina;
  $('#mais').disabled = de+tamanho >= filtro.length;
}
$('#voltar').onclick = () => { pagina--; renderizar(); };
$('#mais').onclick = () => { pagina++; renderizar(); };
busca.oninput = () => { pagina = 0; renderizar(); };
$('#abrir').onclick = () => $('#arquivo').click();
$('#arquivo').onchange = async e => {
  const arquivo = e.target.files[0];
  if (!arquivo) return;
  const tentativa = ++versao;
  e.target.value = '';
  if (arquivo.size > 2000000) return $('[role=alert]').textContent = 'O arquivo excede 2 MB.';
  try {
    const texto = await arquivo.text();
    if (versao === tentativa) abrir(texto, arquivo.name);
  } catch {
    $('[role=alert]').textContent = 'Falha ao ler o arquivo.';
  }
};
$('#separador').onchange = () => abrir(fonte,nome);
$('#exemplo').onclick = () => {
  versao++;
  $('#separador').value = '';
  abrir(exemplo,'oficinas.csv');
};
$('#exemplo').click();

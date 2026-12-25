import { $, criar, botao, copiar, dadosLocais, normalizar } from '../base.js';

const estados = {
  AC:12, AL:27, AP:16, AM:13, BA:29, CE:23, DF:53, ES:32, GO:52, MA:21,
  MT:51, MS:50, MG:31, PA:15, PB:25, PR:41, PE:26, PI:22, RJ:33, RN:24,
  RS:43, RO:11, RR:14, SC:42, SP:35, SE:28, TO:17
};
const amostra = [
  [4202404,'Blumenau'],[4202909,'Brusque'],[4204202,'Chapecó'],
  [4205407,'Florianópolis'],[4209102,'Joinville'],[4209300,'Lages']
].map(([id,nome])=>({id,nome,uf:'SC'}));
const {dados, salvar} = dadosLocais('atlas',{favoritos:[],cache:{}});
const campo = $('select'), busca = $('[type=search]'), filtro = $('[type=checkbox]');
for (const uf of Object.keys(estados)) campo.add(new Option(uf,uf));
campo.value = 'SC';
let pagina = 0, pedido, mensagem = '';
const porPagina = 9;
function mostrar() {
  const uf = campo.value;
  const banco = dados.cache[uf];
  const cidades = filtro.checked ? dados.favoritos : banco?.itens ?? (uf === 'SC' ? amostra : []);
  const termo = normalizar(busca.value);
  const lista = cidades.filter(c=>normalizar(c.nome).includes(termo) || String(c.id).includes(termo));
  const origem = banco ? 'IBGE · ' + uf + ' · ' + banco.data : uf === 'SC' ?
    'Amostra de SC. Consulte o IBGE para ver a lista completa.' : 'Clique em Consultar IBGE.';
  $('#status').textContent = filtro.checked ? 'Favoritos de todas as UFs' : mensagem || origem;
  const paginas = Math.max(1,Math.ceil(lista.length/porPagina));
  pagina = Math.min(pagina,paginas-1);
  $('ul').replaceChildren();
  for (const c of lista.slice(pagina*porPagina,(pagina+1)*porPagina)) {
    const li = criar('li','','painel');
    const topo = criar('div','','entre');
    const i = dados.favoritos.findIndex(f=>f.id===c.id);
    const b = botao(i<0?'☆':'★',()=>{
      if (i<0) dados.favoritos.push(c);
      else dados.favoritos.splice(i,1);
      salvar();
      mostrar();
    },'estrela');
    b.setAttribute('aria-label','Favoritar ' + c.nome);
    b.setAttribute('aria-pressed',i>=0);
    topo.append(criar('h2',c.nome+' · '+c.uf),b);
    const codigo = botao(c.id+'  ⧉',()=>copiar(String(c.id)),'codigo');
    codigo.title = 'Copiar código';
    li.append(topo,codigo);
    $('ul').append(li);
  }
  $('output').textContent = lista.length ? `${pagina+1}/${paginas} · ${lista.length} itens` : 'Sem resultados';
  $('#voltar').disabled = pagina===0;
  $('#mais').disabled = pagina>=paginas-1;
}
$('form').onsubmit = async e => {
  e.preventDefault();
  const uf = campo.value;
  pedido?.abort();
  const atual = pedido = new AbortController();
  const timer = setTimeout(()=>atual.abort(),9000);
  filtro.checked = false;
  pagina = 0;
  mensagem = 'Consultando ' + uf + '…';
  mostrar();
  try {
    const url = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados/'+estados[uf]+'/municipios';
    const resposta = await fetch(url,{signal:atual.signal});
    if (!resposta.ok) throw new Error();
    const json = await resposta.json();
    if (pedido !== atual) return;
    if (!Array.isArray(json) || !json.length || json.some(c=>!c?.nome || !Number.isInteger(c.id))) throw new Error();
    const itens = json.map(({id,nome})=>({id,nome,uf})).sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR'));
    dados.cache[uf] = {itens, data:new Date().toLocaleDateString('pt-BR')};
    salvar();
    mensagem = '';
  } catch {
    if (pedido === atual) mensagem = 'Consulta indisponível. ' + (dados.cache[uf] ? 'Exibindo a lista salva.' : uf==='SC' ? 'Exibindo a amostra de SC.' : 'Tente de novo.');
  } finally {
    clearTimeout(timer);
    if (pedido === atual) mostrar();
  }
};
campo.onchange = () => {
  pedido?.abort();
  pedido = null;
  mensagem = busca.value = '';
  filtro.checked = false;
  pagina = 0;
  mostrar();
};
busca.oninput = filtro.onchange = () => { pagina = 0; mostrar(); };
$('#mais').onclick = () => { pagina++; mostrar(); };
$('#voltar').onclick = () => { pagina--; mostrar(); };
mostrar();

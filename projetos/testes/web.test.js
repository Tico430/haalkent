import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buscar} from '../trilha/busca.js';
import {lerCSV} from '../recorte/csv.js';
import {saldo, csv} from '../giro/estoque.js';
import {segmento, preencher} from '../pingo/pintura.js';
import {luzes, inverter} from '../farol/mapa.js';
import {centavos, dividir} from '../divisa/conta.js';
import {conflito} from '../turno/horario.js';
import {razao, ajustar} from '../contraste/cores.js';

test('Trilha contorna a barreira pelo menor caminho', () => {
  const {rota} = buscar(3,3,new Set([1,4]),0,2);
  assert.deepEqual(rota,[0,3,6,7,8,5,2]);
});

test('Trilha não permite passar da borda direita para a linha seguinte', () => {
  assert.deepEqual(buscar(3,2,new Set([1,5]),2,3).rota,[]);
});

test('Giro impede estoque negativo e frações de peça', () => {
  assert.equal(saldo(5,-5),0);
  assert.equal(saldo(5,-6),null);
  assert.equal(saldo(3,1.5),null);
});

test('Recorte lê uma exportação do Giro com aspas, acento e separador', () => {
  const nome = 'Câmera; 8"';
  assert.deepEqual(lerCSV(csv([{nome,qtd:2,min:4}]))[1],[nome,'2','4']);
});

test('Giro trata nomes que começam com sinal de fórmula como texto', () => {
  assert.equal(lerCSV(csv([{nome:'=1+1',qtd:4,min:2}]))[1][0],"'=1+1");
});

test('Recorte aceita quebras de linha entre aspas, tabulação e último campo vazio', () => {
  assert.deepEqual(lerCSV('x\ty\tz\r\n"a\nb"\t"c""d"\t')[1],['a\nb','c"d','']);
  assert.deepEqual(lerCSV('x,y\n"a;b",2')[1],['a;b','2']);
});

test('Recorte recusa aspas abertas e linhas incompletas', () => {
  assert.throws(()=>lerCSV('x,y\n1,"dois'),/aspas/);
  assert.throws(()=>lerCSV('x,y\n1'),/colunas/);
});

test('Pingo não preenche pela diagonal ou pela borda oposta', () => {
  const tela = Array(256).fill('a');
  for (const i of [14,15,16,32]) tela[i] = 'b';
  preencher(tela,15,'x');
  assert.deepEqual(tela.slice(14,17),['x','x','b']);
  assert.equal(tela[32],'b');
});

test('Pingo liga o início e o fim de uma pincelada sem deixar buracos', () => {
  assert.deepEqual(segmento(0,68),[0,17,34,51,68]);
  assert.deepEqual(segmento(7,4),[7,6,5,4]);
});

test('Farol aplica toques reversíveis inclusive nos quatro cantos', () => {
  for (const lado of [3,4,5]) {
    for (let i=0;i<lado*lado;i++) assert.ok(luzes(lado,[i,i]).every(Boolean));
  }
  assert.equal(luzes(3,[0]).filter(x=>!x).length,3);
  const passos = new Set([0,2,5]);
  for (const i of [2,0,5]) inverter(passos,i);
  assert.equal(passos.size,0);
});

test('Divisa interpreta uma ou duas casas decimais sem arredondamento binário', () => {
  assert.equal(centavos('19,9'),1990);
  assert.equal(centavos('0.01'),1);
  assert.equal(centavos('1,005'),null);
  assert.equal(centavos('-1'),null);
});

test('Divisa equilibra os pagamentos até o último centavo', () => {
  const pessoas = ['A','B','C'];
  for (let valor=1;valor<=99;valor++) {
    const gastos = [{quem:'A',valor},{quem:'B',valor:3}];
    const {total,acertos} = dividir(pessoas,gastos);
    const pagos = {A:valor,B:3,C:0};
    for (const {de,para,valor} of acertos) {
      pagos[de] += valor;
      pagos[para] -= valor;
    }
    pessoas.forEach((p,i) => assert.equal(pagos[p],Math.floor(total/3)+Number(i<total%3)));
  }
});

test('Turno aceita aulas consecutivas e reservas simultâneas em salas distintas', () => {
  const a = {dia:'2026-06-01',sala:'A',inicio:'08:00',fim:'10:00'};
  assert.equal(conflito(a,{...a,inicio:'10:00',fim:'11:00'}),false);
  assert.equal(conflito(a,{...a,sala:'B'}),false);
  assert.equal(conflito(a,{...a,dia:'2026-06-02'}),false);
  assert.equal(conflito(a,{...a,inicio:'09:59',fim:'10:05'}),true);
  assert.equal(conflito(a,{...a,inicio:'08:15',fim:'09:00'}),true);
});

test('Contraste respeita os extremos e corrige pares insuficientes', () => {
  assert.equal(razao('#ffffff','#000000'),21);
  assert.equal(razao('#456789','#456789'),1);
  for (const cor of ['#777777','#ffffff','#022938','#cc3322']) {
    assert.ok(razao(ajustar(cor,cor),cor)>=4.5);
  }
});

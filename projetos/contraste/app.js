import { $, copiar, avisar } from '../base.js';
import { razao, ajustar } from './cores.js';

const texto = $('#texto'), fundo = $('#fundo');
function mostrar() {
  const valor = razao(texto.value, fundo.value);
  $('#amostra').style.color = texto.value;
  $('#amostra').style.background = fundo.value;
  $('#hex1').value = texto.value;
  $('#hex2').value = fundo.value;
  $('output').textContent = valor.toFixed(2).replace('.',',') + ' : 1';
  for (const [campo, minimo] of [['#normal',4.5],['#grande',3],['#aaa',7]]) {
    $(campo).textContent = valor >= minimo ? 'Passa' : 'Insuficiente';
    $(campo).style.color = valor >= minimo ? '#126543' : '#af263a';
  }
  $('#corrigir').disabled = valor >= 4.5;
}
for (const [campo,cor] of [[$('#hex1'),texto],[$('#hex2'),fundo]]) {
  cor.oninput = mostrar;
  campo.onchange = () => {
    const hex = campo.value.trim().replace(/^#/,'');
    if (/^[\da-f]{6}$/i.test(hex)) cor.value = '#' + hex;
    else avisar('Use 6 dígitos hexadecimais.');
    mostrar();
  };
}
$('#trocar').onclick = () => { [texto.value,fundo.value] = [fundo.value,texto.value]; mostrar(); };
$('#corrigir').onclick = () => { texto.value = ajustar(texto.value,fundo.value); mostrar(); };
$('#copiar').onclick = () => copiar(`color: ${texto.value};\nbackground-color: ${fundo.value};`);
mostrar();

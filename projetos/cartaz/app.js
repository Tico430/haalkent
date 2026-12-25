import { $, botao } from '../base.js';
const tela = $('canvas'), ctx = tela.getContext('2d');
const paletas = [
  ['#ff5022','#211930','#fff3d9','Laranja'],
  ['#152cba','#e4fa6a','#eeeefc','Azul'],
  ['#ffc8d9','#582474','#ff6744','Rosa'],
  ['#194437','#f4f0dd','#9edccc','Verde'],
  ['#111111','#ffffff','#989898','Preto']
];
let atual = 0;
function texto(campo, tamanho, y, cor, peso = 600) {
  const valor = $(campo).value.trim().toUpperCase();
  ctx.fillStyle = cor;
  ctx.font = peso + ' ' + tamanho + 'px Arial, sans-serif';
  const largura = ctx.measureText(valor).width;
  if (largura > 960) ctx.font = peso + ' ' + Math.floor(tamanho*960/largura) + 'px Arial, sans-serif';
  ctx.fillText(valor, 57, y);
}
function arte(a,b) {
  const estilo = $('#tema').selectedIndex;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0,368,1080,708);
  ctx.clip();
  ctx.translate(540,722);
  ctx.rotate(Number($('#angulo').value) * Math.PI / 180);
  if (estilo === 0) {
    for (let i=-7;i<=7;i++) {
      ctx.beginPath();
      ctx.ellipse(i*39,0,205,385,i*.077,0,2*Math.PI);
      ctx.strokeStyle = i%3 ? a : b;
      ctx.lineWidth = 15;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0,0,105,0,2*Math.PI);
    ctx.fillStyle = b;
    ctx.fill();
  } else if (estilo === 1) {
    for (let i=-17;i<=17;i++) {
      ctx.beginPath();
      for (let x=-700;x<=700;x+=3) ctx.lineTo(x,44*i+110*Math.sin(x/110+i*.23));
      ctx.strokeStyle = i%4 ? a : b;
      ctx.lineWidth = 24;
      ctx.stroke();
    }
  } else {
    for (let x=-4;x<=4;x++) for (let y=-4;y<=4;y++) {
      ctx.beginPath();
      const inicio = (x+y)*Math.PI/2;
      ctx.moveTo(x*165,y*165);
      ctx.arc(x*165,y*165,160,inicio,inicio+Math.PI/2);
      ctx.fillStyle = (x-y)%2 ? a : b;
      ctx.fill();
    }
  }
  ctx.restore();
}
function desenhar() {
  const [fundo,tinta,destaque] = paletas[atual];
  ctx.fillStyle = fundo;
  ctx.fillRect(0,0,1080,1350);
  texto('#sub',43,88,tinta);
  texto('#titulo',221,313,tinta,900);
  arte(tinta,destaque);
  ctx.fillStyle = tinta;
  ctx.fillRect(58,1118,964,6);
  texto('#data',74,1220,tinta,800);
  texto('#lugar',42,1293,tinta);
  [...$('#cores').children].forEach((b,i)=>b.setAttribute('aria-pressed',i === atual));
}
paletas.forEach(([f,a,b,nome],i) => {
  const op = botao('',()=>{ atual = i; desenhar(); });
  op.setAttribute('aria-label',nome);
  op.style.background = `linear-gradient(90deg, ${f} 50%, ${a} 50% 75%, ${b} 75%)`;
  $('#cores').append(op);
});
$('form').oninput = desenhar;
$('#baixar').onclick = () => {
  const link = document.createElement('a');
  link.download = 'cartaz.png';
  link.href = tela.toDataURL();
  link.click();
};
desenhar();

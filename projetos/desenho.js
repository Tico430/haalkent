// A ilustração usa a mesma escala de pixels do teclado à tela.
export function computador(canvas) {
  const ctx = canvas.getContext('2d');
  const preto = '#181931', azul = '#2348ec', luz = '#fbf6ea', cinza = '#b4b7d1';
  const sombra = '#606593', fundo = '#dcdffd', amarelo = '#ffbc3f';
  function bloco(x,y,w,h,cor) {
    ctx.fillStyle = cor;
    ctx.fillRect(x,y,w,h);
  }
  function caixa(x,y,w,h,cor) {
    bloco(x+2,y,w-4,h,preto);
    bloco(x,y+2,w,h-4,preto);
    bloco(x+2,y+2,w-4,h-4,cor);
  }
  function linha(x,y,dx,dy,cor,t=2) {
    const n = Math.max(Math.abs(dx),Math.abs(dy));
    for (let i=0; i<=n; i++) bloco(x+Math.round(dx*i/n),y+Math.round(dy*i/n),t,t,cor);
  }
  function estrela(x,y,cor) {
    bloco(x-5,y,12,2,cor);
    bloco(x,y-5,2,12,cor);
    bloco(x-1,y-1,4,4,cor);
  }
  bloco(12,87,145,6,fundo);
  bloco(36,92,104,6,fundo);
  bloco(51,97,83,4,fundo);
  // Cabo do mouse
  linha(108,78,39,-4,preto);
  linha(147,74,6,4,preto);
  linha(153,78,0,5,preto);
  linha(153,83,-18,7,preto);
  caixa(121,86,18,11,luz);
  bloco(123,93,14,2,cinza);
  bloco(129,88,2,4,preto);

  // Gabinete, monitor e tela
  caixa(46,65,85,19,cinza);
  caixa(41,66,76,18,luz);
  bloco(43,79,72,3,cinza);
  for (let i=0;i<5;i++) bloco(48+i*3,71,2,5,sombra);
  bloco(83,71,27,3,preto);
  bloco(86,71,12,1,sombra);
  bloco(106,76,4,2,azul);
  caixa(55,58,57,10,sombra);
  caixa(54,8,73,56,sombra);
  lateral();
  function lateral() {
    bloco(115,10,9,41,cinza);
    for (let y=16; y<36; y+=4) bloco(117,y,6,2,preto);
  }
  caixa(43,8,74,57,luz);
  bloco(45,59,70,4,cinza);
  bloco(113,10,2,49,cinza);
  caixa(49,14,61,42,sombra);
  caixa(51,16,57,38,azul);
  bloco(55,19,49,2,'#5779ff');
  bloco(54,21,2,27,'#5779ff');
  for (let i=0;i<3;i++) bloco(51+4*i,58,2,2,preto);
  bloco(103,58,5,2,azul);
  // O pato do editor de pixels
  const pato = ['      gg gg','       ggg','      yyyy','     yyyyyy','     yyyyky','     yyyyooo',' y   yyyyo',' yy yyyyy',' yyyyyyyyy','  yyooyyyy','   yyyyyy'];
  const cor = {g:'#8bfa95',y:'#ffe15c',k:preto,o:'#ff852e'};
  pato.forEach((linha,y)=>[...linha].forEach((c,x)=>{
    if (cor[c]) bloco(66+x*2,23+y*2,2,2,cor[c]);
  }));
  bloco(64,46,17,1,luz);
  bloco(84,46,10,1,luz);
  bloco(94,26,3,2,luz);
  bloco(61,33,2,2,luz);

  // Teclado
  for (let y=0;y<13;y++) {
    const x = 43-Math.floor(y/2);
    bloco(x,84+y,72,1,preto);
    if (y>0 && y<10) bloco(x+2,84+y,68,1,cinza);
    if (y===12) bloco(x+2,84+y,68,1,sombra);
  }
  for (let y=0;y<3;y++) for (let x=0;x<13;x++) {
    tecla(x,y);
  }
  function tecla(x,y) {
    const i = 47+x*5-y*2, j = 85+y*3;
    bloco(i,j,4,2,y===0 && x===0 ? azul : luz);
    bloco(i,j+2,4,1,sombra);
  }
  bloco(59,91,26,2,luz);
  bloco(98,91,9,2,azul);

  // Vaso
  caixa(16,68,21,9,amarelo);
  caixa(18,75,17,14,'#ff8045');
  bloco(22,77,3,8,amarelo);
  for (const [x,y,dx,dy] of [[25,64,-11,-7],[25,63,1,-17],[26,64,9,-10]]) {
    linha(x,y,dx,dy,preto,5);
    linha(x+1,y+1,dx,dy,'#31aa80',3);
  }
  estrela(18,27,azul);
  estrela(146,41,amarelo);
  estrela(135,14,azul);
  bloco(30,36,3,3,preto);
  bloco(156,54,3,3,azul);
}

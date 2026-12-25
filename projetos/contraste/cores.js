const canais = cor => cor.slice(1).match(/../g).map(hex => parseInt(hex,16));

function luminancia(cor) {
  const [r,g,b] = canais(cor).map(valor => {
    const c = valor/255;
    return c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4;
  });
  return .2126*r + .7152*g + .0722*b;
}
export function razao(a,b) {
  const x = luminancia(a), y = luminancia(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}

// Mistura progressivamente a cor com preto ou branco, sem alterar o fundo.
export function ajustar(texto,fundo) {
  const rgb = canais(texto);
  for (let i=0; i<=255; i++) {
    for (const alvo of [0,255]) {
      const cor = '#' + rgb.map(c => Math.round(c + (alvo-c)*i/255).toString(16).padStart(2,'0')).join('');
      if (razao(cor,fundo) >= 4.5) return cor;
    }
  }
}

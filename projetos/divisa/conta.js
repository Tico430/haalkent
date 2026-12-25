export function centavos(entrada) {
  const partes = entrada.trim().match(/^(\d{1,7})(?:[.,](\d{1,2}))?$/);
  if (!partes) return null;
  return Number(partes[1])*100 + Number((partes[2] || '').padEnd(2,'0'));
}

export function dividir(pessoas,gastos) {
  const total = gastos.reduce((s,g)=>s+g.valor,0);
  const acertos = [];
  if (!pessoas.length) return {total,acertos};
  // Os primeiros nomes absorvem o resto de até um centavo por pessoa.
  const cota = Math.floor(total/pessoas.length);
  const saldos = pessoas.map((nome,i) => {
    const pago = gastos.filter(g=>g.quem===nome).reduce((s,g)=>s+g.valor,0);
    return {nome, saldo:pago - cota - Number(i < total%pessoas.length)};
  });
  const credores = saldos.filter(p=>p.saldo>0);
  let i = 0;
  for (const devedor of saldos) {
    while (devedor.saldo < 0) {
      const credor = credores[i];
      const valor = Math.min(-devedor.saldo,credor.saldo);
      acertos.push({de:devedor.nome,para:credor.nome,valor});
      devedor.saldo += valor;
      credor.saldo -= valor;
      if (!credor.saldo) i++;
    }
  }
  return {total,acertos};
}

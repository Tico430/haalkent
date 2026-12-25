export function minutos(horario) {
  const [h,m] = horario.split(':').map(Number);
  return h*60 + m;
}
export function conflito(a,b) {
  return a.dia === b.dia && a.sala === b.sala &&
    minutos(a.inicio) < minutos(b.fim) && minutos(b.inicio) < minutos(a.fim);
}

function sumarRango(inicio, fin) {
  let s = 0;
  for (let i = inicio; i <= fin; i++) {
    s += i;
  }
  return s;
}

console.log(sumarRango(0, 10));
console.log(sumarRango(12, 14));
console.log(sumarRango(5, 5));
function contarRango(n1, n2) {
  let c = 0;
  for (let i = n1 + 1; i < n2; i++) {
    c++;
  }
  return c;
}

console.log(contarRango(1, 9));
console.log(contarRango(1332, 8743));
console.log(contarRango(5, 6));
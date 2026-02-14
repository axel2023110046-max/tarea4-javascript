function distancia(s1, s2) {
  let d = 0;
  let len = Math.max(s1.length, s2.length);
  for (let i = 0; i < len; i++) {
    if (s1[i] !== s2[i]) d++;
  }
  return d;
}

console.log(distancia("hola", "hola"));
console.log(distancia("sol", "tol"));
console.log(distancia("carro", "correr"));
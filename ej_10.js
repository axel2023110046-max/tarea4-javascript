function numeroDeCaracteres(s, car) {
  let c = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === car) c++;
  }
  return c;
}

console.log(numeroDeCaracteres("Hola Mundo", "o"));
console.log(numeroDeCaracteres("MMMMM", "m"));
console.log(numeroDeCaracteres("eeee", "e"));
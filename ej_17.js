function capitalizar(s) {
  let p = s.split(" ");
  for (let i = 0; i < p.length; i++) {
    if (p[i].length > 0) {
      p[i] = p[i][0].toUpperCase() + p[i].slice(1);
    }
  }
  return p.join(" ");
}

console.log(capitalizar("hola mundo"));
console.log(capitalizar("make it real"));
function capitalizar(s) {
  if (s.length === 0) return "";
  return s[0].toUpperCase() + s.slice(1);
}

console.log(capitalizar("pedro"));
console.log(capitalizar("hola mundo"));
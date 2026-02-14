function numerosAPalabras(arr) {
  const p = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    res.push(p[arr[i]]);
  }
  return res;
}

console.log(numerosAPalabras([0, 1, 2, 3, 4]));
function terminanConS(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let p = arr[i].toLowerCase();
    if (p[p.length - 1] === "s") res.push(arr[i]);
  }
  return res;
}

console.log(terminanConS(["pruebas", "arroz", "árbol", "tokens"]));
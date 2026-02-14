function removerCeros(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) res.push(arr[i]);
  }
  return res;
}

console.log(removerCeros([0, 1, 0, 2, 0, 3]));
console.log(removerCeros([9, 3, 6, 4]));
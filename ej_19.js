function min(arr) {
  let valor = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < valor) valor = arr[i];
  }
  return valor;
}

console.log(min([3, 9, 6]));
console.log(min([67, 35, 54, 26]));
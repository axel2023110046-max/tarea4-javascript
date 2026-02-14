function max(arr) {
  let valor = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > valor) valor = arr[i];
  }
  return valor;
}

console.log(max([3, 9, 6]));
console.log(max([67, 35, 54, 26]));
function multiplicarArreglo(arr) {
  if (arr.length === 0) return 1;
  let m = 1;
  for (let i = 0; i < arr.length; i++) {
    m *= arr[i];
  }
  return m;
}

console.log(multiplicarArreglo([4, 1, 2, 3]));
console.log(multiplicarArreglo([1, 2, 3, 4, 5, 6, 7, 8]));
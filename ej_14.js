function sumarArreglo(arr, pi, pf) {
  let s = 0;
  for (let i = pi; i <= pf; i++) {
    s += arr[i];
  }
  return s;
}

console.log(sumarArreglo([1, 2, 3], 1, 2));
console.log(sumarArreglo([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3, 6));
function sumarArreglo(arr) {
  let s = 0;
  for (let i = 0; i < arr.length; i++) {
    s += arr[i];
  }
  return s;
}

console.log(sumarArreglo([3, 1, 2]));
console.log(sumarArreglo([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
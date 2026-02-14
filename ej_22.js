function posiciones(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) res.push(i);
  }
  return res;
}

console.log(posiciones([1, 2, 3, 4, 5, 6]));
function numAsteriscos(m) {
  let c = 0;
  for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
      if (m[i][j] === "*") c++;
    }
  }
  return c;
}

console.log(numAsteriscos([['*', '', '*'], ['', '*', ''], ['*', '', '*']]));
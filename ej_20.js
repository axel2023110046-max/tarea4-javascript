function password(s) {
  let res = s.toLowerCase().split(" ").join("");
  let f = "";
  for (let i = 0; i < res.length; i++) {
    let c = res[i];
    if (c === "a") f += "4";
    else if (c === "e") f += "3";
    else if (c === "i") f += "1";
    else if (c === "o") f += "0";
    else f += c;
  }
  return f;
}

console.log(password("hola"));
console.log(password("esta es una prueba"));
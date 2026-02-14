function numeroDeAes(s) {
  let c = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "a") c++;
  }
  return c;
}

console.log(numeroDeAes("abracadabra"));
console.log(numeroDeAes("etinol"));
console.log(numeroDeAes(""));
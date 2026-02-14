function likes(n) {
  if (n >= 1000000) return Math.floor(n / 1000000) + "M";
  if (n >= 1000) return Math.floor(n / 1000) + "K";
  return n.toString();
}

console.log(likes(983));
console.log(likes(1900));
console.log(likes(54000));
console.log(likes(120800));
console.log(likes(25222444));
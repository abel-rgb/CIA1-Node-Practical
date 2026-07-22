function getStatus(name, marks) {
  return marks >= 40 ? `${name} - Pass` : `${name} - Fail`;
}
console.log(getStatus("Abel", 75));
** start of script.js **

function truncateString(string, limit){
  if (string.length > limit ){
    return string.substr(0, limit) + "..."
  }
 else {
  return string
}
}
let str ;

console.log(truncateString("A-tisket a-tasket A green and yellow basket",8))
console.log(truncateString("Peter Piper picked a peck of pickled peppers", 11))
console.log(truncateString("A-", 1))
console.log(truncateString("Absolutely Longer", 2))


** end of script.js **


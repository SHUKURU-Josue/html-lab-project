const fortune1 = "Your cat will look very cuddly today."
const fortune2 ="The weather will be nice tomorrow."
const fortune3 = "Be cautious of your new neighbors."
const fortune4 ="You will find a new hobby soon."
const fortune5 ="It would be wise to avoid the color red today."
let min=1
let max=5
let randomNumber = Math.round(Math.random() * (max + min) - min);
console.log(randomNumber)
let selectedFortune
if (randomNumber==0){
  selectedFortune=fortune1
}
else if (randomNumber==1){
  selectedFortune=fortune2
}
else if (randomNumber==2){
  selectedFortune=fortune3
}
else if (randomNumber==3){
  selectedFortune=fortune4
}
else {
  selectedFortune=fortune5
}
console.log(selectedFortune)
document.getElementById("random_value").textContent=selectedFortune;


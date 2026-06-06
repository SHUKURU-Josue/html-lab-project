let age=25;
//console.log(age);
// let poem="Roses are r£d \nsun is rising \nrainbow is multicolor ";
// console.log(poem);  
const name="SHUKURU Josue Amen";
const myNewAge="23";
const message=`my name is:${name} and i am ${myNewAge} years old !`;
console.log(message);

// Another feature of template literals is that they allow you to embed JavaScript expressions directly within the string, like in this example:

const song = "je suis da la joie";
	const score = 9.5;
	const highestScore = 10;
	const output = `One of my favorite songs is "${song}". I rated it ${
	  (score / highestScore) * 100
	}%.`;
	console.log(output); 

    // The indexOf() method takes two arguments:
    //  the first is the substring you want to find within the larger string, 
    // and the second is an option starting position for the search. 
    // If you don’t provide a starting position, the search will begin at the start of the string.

    // In this context, an argument is a value you give to a function or method when you call it, 
    // enabling that function or method to perform its task using the specific information you provide. 
    // You will learn more about arguments in future lessons.


   let sentence = "JavaScript is awesome";
    let position = sentence.indexOf("awesome");
    console.log(position);
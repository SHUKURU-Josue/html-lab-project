const maskEmail = (emailMask) => {
  let atIndex = emailMask.indexOf("@");
  let userName = emailMask.slice(0, atIndex);
  let domain = emailMask.slice (atIndex);

    const firstChar = userName[0];
  const lastChar = userName[userName.length - 1];
  const middleLength = userName.length - 2;


  let maskedEmail = firstChar + "*".repeat(middleLength) + lastChar;


  return maskedEmail + domain ;

}
let email ="  @gmail.com";
  console.log (email);
  console.log(maskEmail(email))
  email ="apple.pie@example.com";
    console.log (email);
    console.log(maskEmail(email));
  email = "freecodecamp@example.com";
    console.log (email);
    console.log(maskEmail(email));
  email = "info@test.dev"
    console.log (email);
    console.log(maskEmail(email));
  email = "user@domain.org";
    console.log (email);
    console.log(maskEmail(email));
   
  
 
 

// I want to check the password strength
// Password should have the following
// 8 characters or longer
// 1 uppercase
// 1 lowercase
// a number
// Based on this the score should increase (score++)

function passwordStrength(password) {
  let score = 0;
  if (password.length < 8) {
    return "too short";
  }

  if (password.length >= 8) {
    score++;
  }
  if (
    password
      .split("")
      .some((char) => char === char.toLowerCase() && isNaN(char))
  ) {
    score++;
  }

  if (
    password
      .split("")
      .some((char) => char === char.toUpperCase() && isNaN(char))
  ) {
    score++;
  }

  if (password.split("").some((char) => !isNaN(char))) {
    score++;
  }

  if (score <= 1) {
    return "Very Weak Password";
  } else if (score <= 2) {
    return "Weak Password";
  } else if (score <= 3) {
    return "Moderate Password";
  } else {
    return "Strong Password";
  }

  // we could also use
  // if(password.split("").some(char=>Number(char)<=0 && Number(char)>=9))
}
console.log(passwordStrength("Xfactor32"));

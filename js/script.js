const output = document.getElementById("output");
function showOnPage(label, message) {
  output.innerHTML += `<p><strong>${label}:</strong> ${message}</p>`;
}


function greet(name = "friend") {
  showOnPage("Greeting", `Hello, ${name}! Welcome to Day 23.`);
}

greet("Mr Emmanuel");   
greet("Miss Moyin");   
greet();         



const add = (a, b) => a + b;
const sum = add(15, 25);
showOnPage("Add (Arrow Function)", `15 + 25 = ${sum}`);



function calculateDiscount(price, percent) {
  const discountAmount = (price * percent) / 100;
  return price - discountAmount;
}

const finalPrice = calculateDiscount(5000, 20);
showOnPage("Discount Calculator", `₦5000 with 20% off is ₦${finalPrice}`);



function isAdult(age) {
  return age >= 18;
}

const userAge = 20;
if (isAdult(userAge)) {
  showOnPage("Age Check", `Age ${userAge}: You are an adult.`);
} else {
  showOnPage("Age Check", `Age ${userAge}: You are a minor.`);
}



function secretMessage() {
  const hiddenText = "Testing";
  return hiddenText;
}
secretMessage();

try {
 
  showOnPage("Scope Test", hiddenText);
} catch (error) {
  showOnPage("Scope Error (Step 34)", `${error.name}: ${error.message}`);
}

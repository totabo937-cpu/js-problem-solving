
// 1-

//  var name = prompt("What is your name?");
//   var age = prompt("How old are you?");

//  var birthYear = 2026 - Number(age);

//  console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);


// 2-
//  var egp = prompt("Enter the amount in EGP:");
//  var amount = Number(egp);
//  var USD_RATE = 47.22;
//  var EUR_RATE = 54.35;
//  var GBP_RATE = 61.95;

//  var usd = (amount / USD_RATE).toFixed(2);
//  var eur = (amount / EUR_RATE).toFixed(2);
//  var gbp = (amount / GBP_RATE).toFixed(2);
//  console.log(`${amount} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);


// 3-
//  var input = prompt("Enter a number:");
// var number = Number(input);

//  if (number % 2 === 0) {
//   console.log(number + " is an even number");
// } else {
//    console.log(number + " is an odd number");
//  }


// 4-

//  var hour = 20;

//  if (hour >= 0 && hour <= 11) {
//    console.log("Good morning!");
//  } else if (hour >= 12 && hour <= 17) {
//    console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//    console.log("Good evening!");
// } else {
//    console.log("Invalid hour");
// }



// 5-

//  var score1 = Number(prompt("Enter the first score:"));
//  var score2 = Number(prompt("Enter the second score:"));
//  var score3 = Number(prompt("Enter the third score:"));

//  var average = (score1 + score2 + score3) / 3;

//  let status = "Fail";

//  if (average >= 50) {
//    status = "Pass";
// }

//  console.log("Average: " + average.toFixed(2) + ", Status: " + status);

// 6-
//  var num1 = Number(prompt("Enter the first number:"));
//  var num2 = Number(prompt("Enter the second number:"));
//  var operator = prompt("Enter an operator (+, -, *, /):");

//  let result;

//  switch (operator) {
//   case "+":
//     result = num1 + num2;
//    break;
//   case "-":
//     result = num1 - num2;
//     break;
//   case "*":
//     result = num1 * num2;
//     break;
//    case "/":
//      result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
//      break;
//    default:
//      result = "Invalid operator";
//  }

//  console.log(`${num1} ${operator} ${num2} = ${result}`);

// 7-
//  var num = Number(prompt("Enter a number:"));

//  for (let i = 1; i <= 10; i++) {
//    console.log(`${num} x ${i} = ${num * i}`);
//  }

// 8-



//  let result = "";

//  for (let i = 2; i <= 10; i += 2) {
//    result += i;
//  }

//  console.log(result); // 246810



// 9-
//  let result = 1;

// for (let i = 1; i <= 5; i++) {
//    result *= i;
//  }

//  console.log(result); // 120

// 10-
//  let n = 1;

//  while (n * n <= 50) {
//    n++;
//  }

//  console.log(n); // 8

// 11-
//  let num1 = Number(prompt("Enter the first number:"));

//  let num2 = Number(prompt("Enter the second number:"));

//  num1 = num1 + num2;
//  num2 = num1 - num2;
//  num1 = num1 - num2;

// console.log(`After Swapping: num1=${num1}, num2=${num2}`);

// 12-
// var age = Number(prompt("Enter your age:"));
//  var answer = prompt("Do you have a ticket? (yes/no)");

//  var hasTicket = Boolean(answer && answer === "yes");
//  var access = age >= 18 || hasTicket;

//  if (access) {
//    console.log("Access granted: " + access);
//  } else {
//   console.log("Access denied: " + access);
//  }

// 13-

//  var a = Number(prompt("Enter the first number:"));
//  var b = Number(prompt("Enter the second number:"));
//  var c = Number(prompt("Enter the third number:"));

//  let largest;

//  if (a >= b) {
//    if (a >= c) {
//     largest = a;
//    } else {
//     largest = c;
//    }
//  } else {
//    if (b >= c) {
//     largest = b;
//   } else {
//      largest = c;
//    }
//  }

//  console.log("Largest number is: " + largest);
// 14-
//  var hours = Number(prompt("Enter hours worked:"));
//  var rate = Number(prompt("Enter hourly rate:"));

// let regular;
//  let overtime;

//  if (hours > 40) {
//    regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
//  } else {
//    regular = hours * rate;
//   overtime = 0;
//  }

//  var total = regular + overtime;

// console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);
// 15-
//  var weight = Number(prompt("Enter your weight (kg):"));
//  var height = Number(prompt("Enter your height (m):"));

// var bmi = weight / (height * height);

//  let category;

//  if (bmi < 18.5) {
//    category = "Underweight";
//  } else if (bmi < 25) {
//   category = "Normal weight";
//  } else if (bmi < 30) {
//   category = "Overweight";
//  } else {
//   category = "Obese";
// }

// console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);
// 16-

//  var amount = Number(prompt("Enter the purchase amount:"));

//  var tax = amount * 10 / 100;
//  let discount = 0;

//  if (amount > 100) {
//    discount = amount * 5 / 100;
//  }

//  var final = amount + tax - discount;

//  console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);

// 17-
//  let currentBalance = 500;

//  var operation = Number(prompt("Choose an operation (1: Balance, 2: Withdraw, 3: Deposit):"));
//  let amount;

//  switch (operation) {
//   case 1:
//     console.log(`Your balance is $${currentBalance}`);
//      break;

//   case 2:
//     amount = Number(prompt("Enter the amount to withdraw:"));

//     if (!(amount > 0)) {
//       console.log("Invalid amount");
//      } else if (amount > currentBalance) {
//       console.log("Insufficient funds");
//      } else {
//        currentBalance -= amount;
//        console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
//      }
//      break;

//    case 3:
//     amount = Number(prompt("Enter the amount to deposit:"));

//     if (!(amount > 0)) {
//        console.log("Invalid amount");
//      } else {
//       currentBalance += amount;
//       console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
//      }
//     break;

//    default:
//      console.log("Invalid operation");
//  }


// 18-
// for (let i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else {
//     console.log(i);
//   }
// }

// 19-
// var rows = Number(prompt("Enter the number of rows:"));
//  let pattern = "";

//  for (let i = 1; i <= rows; i++) {
//    for (let j = 1; j <= i; j++) {
//      pattern += "*";
//    }
//    pattern += "\n";
//  }

//  console.log(pattern);

// 20-
//  var num = prompt("Enter a number:");
//  let sum = 0;

//  for (let i = 0; i < num.length; i++) {
//    sum += Number(num[i]);
//  }

//  console.log("Sum of digits: " + sum);
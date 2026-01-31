// Question 1:
// Even or Odd Checker


// store a number in a variable

let number = 12;

// check if the number is even or Odd

if (number % 2 === 0) {
    console.log(number + " is an Even number");
} else {
    console.log(number + " is an Odd number");
}

// Question 2:
// Age Eligibility Checker
// store age in a variable

let age = 18;
// check if the age is 18 or above

if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}


// Question 3:
// Grade Evaluator
// store a student score
let score = 75
// evaluate the grade based on the score
if (score>=70) {console.log("Grade A")
    
} else if (score>=60) {console.log("Grade B")

    
} else if (score>=50){console.log("Grade C")


} else 
{console.log("Fail")

}

// Question 4:
// Login Validation
//Create variables for username and password

let username = "admin";
let password = "1234";
// validate the login credentials
if (username === 'admin' && password === '1234') {
console.log('Login Successful')   
} else {
    console.log('Invalid Credentials')
}


// Question 5:
// Product Discount Calculator
// Product details

let productDescription = {
    name : "Refrigerator",
    price: 200000,
    isMember: true 
};
// final price

let finalPrice;

if(productDescription.isMember) {
    finalPrice = productDescription.price * 0.9; // 10% discount for members
}else {
    finalPrice = productDescription.price; // no discount for non-members
}

// print final price
console.log("productDescription:", productDescription.name);
console.log("Final Price:", finalPrice);


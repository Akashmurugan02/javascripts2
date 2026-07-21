//task 1
// Employee Profile

let employeeName = "Naveen";
let employeeId = "EMP1001";
let department = "Frontend";
let salary = 25000;
let isPermanent = true;

console.log("Name :", employeeName);
console.log("Employee ID :", employeeId);
console.log("Department :", department);
console.log("Salary :", salary);
console.log("Permanent :", isPermanent);

//task 2
// Employee Profile using Object
// Student Details

let student = {
    name: "Rahul",
    age: 20,
    course: "CSE",
    college: "ABC Engineering College",
    passed: true
};

console.log("Student Name :", student.name);
console.log("Course :", student.course);
console.log("Passed Status :", student.passed);

//task 3
// Employee Profile using Object

// Shopping Cart

let cart = ["Milk", "Rice", "Oil", "Sugar", "Soap"];

console.log(cart[0]);                  // First product
console.log(cart[2]);                  // Third product
console.log(cart[cart.length - 1]);    // Last product
console.log(cart.length);              // Total products

//task 4
// Employee Profile using Object

// Company Employee Database

let employeeProfile = {
    name: "Naveen",
    designation: "Frontend Developer",
    salary: 25000,
    skills: ["HTML", "CSS", "JavaScript"]
};

// Print details
console.log("Employee Name :", employeeProfile.name);
console.log("Designation :", employeeProfile.designation);
console.log("Second Skill :", employeeProfile.skills[1]);

//task 5
// Employee Profile using Object

// Task 5 - Salary Calculation

let basicSalary = 25000;
let bonus = 5000;

let totalSalary = basicSalary + bonus;

console.log(totalSalary);

// task 6
// Employee Profile using Object

// GST Calculator

let productPrice = 4500;
let gst = 18;

// Calculate GST Amount
let gstAmount = (productPrice * gst) / 100;

// Calculate Final Amount
let finalAmount = productPrice + gstAmount;

// Print Output
console.log("Product Price :", productPrice);
console.log("GST :", gst + "%");
console.log("GST Amount :", gstAmount);
console.log("Final Amount :", finalAmount);

//task 7
// Employee Profile using Object

// Task 7 - Even or Odd

let number = 25;

let parityResult = (number % 2 === 0) ? "Even Number" : "Odd Number";

console.log(parityResult);


//task 8
// Employee Profile using Object


let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login Success");
} else {
    console.log("Invalid Credentials");
}


//task 9
// Employee Profile using Object

let age = 22;

let voteResult = age >= 18 ? "Eligible for Vote" : "Not Eligible";

console.log(voteResult);


//task 10
// Employee Profile using Object

let salaryAmount = 40000;
let experience = 3;

if (salaryAmount > 30000 && experience >= 2) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}


//task 11
// Employee Profile using Object

let price = 5000;
let discount = 10;

let discountAmount = (price * discount) / 100;
let finalPrice = price - discountAmount;

console.log("Discount Amount :", discountAmount);
console.log("Final Price :", finalPrice);


//task 12
// Employee Profile using Object

let name = "Rahul";
let email = "rahul@gmail.com";
let phone = "9876543210";
let city = "Chennai";

console.log("----- User Details -----");
console.log("Name :", name);
console.log("Email :", email);
console.log("Phone :", phone);
console.log("City :", city);

//task 13
// Employee Profile using Object

let profile = {
    username: "rahul123",
    followers: 2500,
    following: 450,
    posts: 120,
    verified: true
};

console.log("Username :", profile.username);
console.log("Followers :", profile.followers);
console.log("Verified Status :", profile.verified);


//task 14
// Employee Profile using Object


let menu = ["Idli", "Dosa", "Poori", "Meals", "Parotta"];

console.log("Second Item :", menu[1]);
console.log("Fourth Item :", menu[3]);
console.log("Last Item :", menu[4]);

//task 15
// Employee Profile using Object

let accountBalance = 25000;
let withdraw = 8000;

let remainingBalance = accountBalance - withdraw;

console.log("Remaining Balance :", remainingBalance);


//task 16
// Employee Profile using Object

let mobilePrice = 25000;
let exchange = 5000;
let coupon = 2000;

let mobileFinalAmount = mobilePrice - exchange - coupon;

console.log("Final Amount :", mobileFinalAmount);


//task 17
// Employee Profile using Object

let yearsOfExperience = 5;
let performance = true;

if (yearsOfExperience >= 5 && performance === true) {
    console.log("Promotion Approved");
} else {
    console.log("Promotion Pending");
}

//task 18
// Employee Profile using Object


let ticketPrice = 180;
let people = 5;

let totalAmount = ticketPrice * people;

console.log("Total Amount :", totalAmount);

//task 19
// Employee Profile using Object

let temperature = 38;

let weather = temperature >= 35 ? "Hot Day" : "Normal Weather";

console.log(weather);


//task 20
// Employee Profile using Object                            

let employeeRecord = {
    empCode: "EMP1001",
    name: "Rahul",
    department: "Frontend",
    designation: "Associate Software Engineer",
    salary: 28000,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    permanent: true
};

console.log("Employee Code :", employeeRecord.empCode);
console.log("Employee Name :", employeeRecord.name);
console.log("Department :", employeeRecord.department);
console.log("Salary :", employeeRecord.salary);
console.log("Last Skill :", employeeRecord.skills[3]);
console.log("Permanent Status :", employeeRecord.permanent);
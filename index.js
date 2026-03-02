//Task 1
let name="Sudarshan"
let  age=26
let city="Banglore"
 
console.log("My name is " + name +".");
console.log("I am "+ age +" years old.")
console.log("I am from " + city+".");
    

// Task 2
prompt("Username")

alert("Welcome")

confirm("Do you want to learn JavaScript")
 if(confirm){
    alert("Great Choice!");
 } else{
    alert("No Problem!");
 }

 //Task 3
  
let str = "Hi";
let num = 10;
let bool = true;
let undef;
let empty = null;

console.log("Value: " + str + " | Type: " + typeof str);
console.log("Value: " + num + " | Type: " + typeof num);
console.log("Value: " + bool + " | Type: " + typeof bool);
console.log("Value: " + undef + " | Type: " + typeof undef);
console.log("Value: " + empty + " | Type: " + typeof empty);

//task 4
let colors = ["Green", "Pink", "Red", "Yellow", "Black", "Orange"];

console.log("First color: " + colors[0]);
console.log("Last color: " + colors[colors.length - 1]);
console.log("Total colors: " + colors.length);

for (let i = 0; i < colors.length; i++) {
    console.log("Color " + i + ": " + colors[i]);
}

//task 5
let subjects = ["Physics", "Science", "English", "Chemistry", "Computer Science"];

let index = prompt("Enter index number (0 to 4):");

console.log("Selected Subject: " + subjects[index]);

//task 6
let student = {
    name: "Sudarshan patil",
    age: 26,
    course: "Bsc",
    skills: ["HTML", "CSS", "JavaScript"]
};

console.log("Student Name: " + student.name);
console.log("Second Skill: " + student.skills[1]);
console.log("Course Name: " + student.course);

//task 7
let product = {
    name: "Iphone",
    price: 75000,
    category: "Electronics",
    inStock: true
};

console.log("Product Name: " + product.name);
console.log("Price: " + product.price);
console.log("Available: " + (product.inStock ? "Yes" : "No"));

if (!product.inStock) {
    console.log("Out of Stock");
}

//task 8
let fruits = {
    tropical: ["mango", "pineapple"],
    berries: ["strawberry", "blueberry"],
    citrus: ["orange", "lemon"]
};

console.log("- " + fruits.berries[1]);
console.log("- " + fruits.tropical[0]);
console.log("- " + fruits.citrus[1]);

let totalCategories = Object.keys(fruits).length;
console.log("Total Categories: " + totalCategories);
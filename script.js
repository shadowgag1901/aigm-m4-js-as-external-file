// External JavaScript file - script.js

function sayHello() {
    document.getElementById("greeting").innerHTML = "Hello from an external JS file!";
}

function showSum(a, b) {
    var total = a + b;
    document.getElementById("result").innerHTML = "Sum of 8 and 12 is: " + total;
}

// Call the functions
sayHello();
showSum(8, 12);

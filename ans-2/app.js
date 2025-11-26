let num1 = +prompt("Enter first integer:");
let num2 = +prompt("Enter second integer:");

if (num1 > num2) {
    alert(num1 + " is larger.");
}
else if (num2 > num1) {
    alert(num2 + " is larger.");
}
else {
    alert("Both numbers are equal.");
}

let correctPassword = "2105";
let userPassword = prompt("Please enter your password:2105");

if (userPassword === null || userPassword === "") {
    alert("Please enter your password");
} else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} else {
    alert("Incorrect password");
}

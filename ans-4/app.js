let char = prompt("Enter a single character:");

if (char.length !== 1) {
    alert("Please enter exactly one character.");
} else {
    char = char.toLowerCase();  // Convert to lowercase

    if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
        alert(true);   // It is a vowel
    } else {
        alert(false);  // It is not a vowel
    }
}

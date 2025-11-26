let char = prompt("Enter a single character:");

if (char.length !== 1) {
    alert("Please enter exactly one character.");
} else {
    let ascii = char.charCodeAt(0);

    if (ascii >= 48 && ascii <= 57) {
        alert("The input is a NUMBER.");
    }
    else if (ascii >= 65 && ascii <= 90) {
        alert("The input is an UPPERCASE LETTER.");
    }
    else if (ascii >= 97 && ascii <= 122) {
        alert("The input is a LOWERCASE LETTER.");
    }
    else {
        alert("The input is neither a number nor a letter.");
    }
}

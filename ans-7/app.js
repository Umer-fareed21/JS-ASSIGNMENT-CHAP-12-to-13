let time = prompt("Enter time in 24-hour format (e.g., 19):");

time = Number(time);

if (time >= 0 && time < 12) {
    alert("Good morning");
}
else if (time >= 12 && time < 17) {
    alert("Good afternoon");
}
else if (time >= 17 && time < 21) {
    alert("Good evening");
}
else if (time >= 21 && time <= 23) {
    alert("Good night");
}
else {
    alert("Invalid time format");
}

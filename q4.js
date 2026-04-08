let base = parseInt(prompt("Enter base:"));
let distance = parseInt(prompt("Enter distance:"));
let minutesLate = parseInt(prompt("Enter minutes late:"));
let seed = parseInt(prompt("Enter seed:"));

let fare = base + 7 * distance;

if (minutesLate > 15) {
    fare = fare + 20;
}

if (distance > 10) {
    fare = fare + Math.floor(fare * 0.1);
}

if (seed % 2 == 1) {
    fare = fare - seed;
} else {
    fare = fare + seed;
}


while (fare % 5 != 0) {
    fare++;
}

alert(fare);
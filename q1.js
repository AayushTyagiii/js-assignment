let L = parseInt(prompt("Enter L:"));
let R = parseInt(prompt("Enter R:"));
let K = parseInt(prompt("Enter K:"));

let count = 0;


function isPrime(num) {
    if (num < 2) return false;

    for (let i = 2; i * i <= num; i++) {
        if (num % i == 0) {
            return false;
        }
    }
    return true;
}

for (let x = L; x <= R; x++) {

    if (x % K == 0) {

        let temp = x;
        let sum = 0;
        let hasZero = false;

        while (temp > 0) {
            let digit = temp % 10;

            if (digit == 0) {
                hasZero = true;
            }

            sum = sum + digit;
            temp = Math.floor(temp / 10);
        }

        if (!hasZero && isPrime(sum)) {
            count++;
        }
    }
}

alert(count);
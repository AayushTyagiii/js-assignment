let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

let answer = -1;


function isPalindrome(num) {
    let original = num;
    let reverse = 0;

    while (num > 0) {
        let digit = num % 10;
        reverse = reverse * 10 + digit;
        num = Math.floor(num / 10);
    }

    return original == reverse;
}

for (let X = 0; X <= 100000; X++) {

    let value = N + X;

    if (value % K == 0 && isPalindrome(value)) {
        answer = X;
        break;
    }
}

alert(answer);
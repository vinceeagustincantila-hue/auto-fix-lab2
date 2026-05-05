function add(a, b) {
    let result = a + b;
    return result;
}

function multiply(a, b) {
    let result = a * b;
    return result; // This must return 6 when given 2 and 3
}

function isOdd(num) {
    return num % 2 !== 0; // This must return true for 3
}

module.exports = { add, multiply, isOdd };
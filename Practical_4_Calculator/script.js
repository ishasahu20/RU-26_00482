let n1 = document.getElementById("num1");
let n2 = document.getElementById("num2");
let result = document.getElementById("result");

function getNumbers() {
    return [Number(n1.value), Number(n2.value)];
}

function add() {
    let [a, b] = getNumbers();
    result.innerHTML = "Result: " + (a + b);
}

function subtract() {
    let [a, b] = getNumbers();
    result.innerHTML = "Result: " + (a - b);
}

function multiply() {
    let [a, b] = getNumbers();
    result.innerHTML = "Result: " + (a * b);
}

function divide() {
    let [a, b] = getNumbers();

    if (b === 0) {
        result.innerHTML = "Cannot divide by zero!";
    } else {
        result.innerHTML = "Result: " + (a / b);
    }
}

document.getElementById("add").addEventListener("click", add);
document.getElementById("sub").addEventListener("click", subtract);
document.getElementById("mul").addEventListener("click", multiply);
document.getElementById("div").addEventListener("click", divide);
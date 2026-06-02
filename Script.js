let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    if (display.value === "") {
        alert("Please enter a calculation");
        return;
    }

    try {
        display.value = eval(display.value);
    } catch {
        alert("Invalid calculation");
        display.value = "";
    }
}
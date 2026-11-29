let count = 0;
let display = document.getElementById("count");
let increase = document.getElementById("increase");
let decrease = document.getElementById("decrease");
let reset = document.getElementById("resetBtn");
let timer;

increase.addEventListener("click", function () {
    clearInterval(timer);
    timer = setInterval(function () {
        count++;
        display.innerText = count;
    }, 500);
});

decrease.addEventListener("click", function() {
    clearInterval(timer);
    timer = setInterval (function() {
        count--;
        display.innerText = count;
    }, 500);
});

reset.addEventListener ("click", function() {
    clearInterval(timer);
    count = 0;
    display.innerText =  count;
});

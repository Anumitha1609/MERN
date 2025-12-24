let count = 0;

const countValue = document.getElementById("count");
const incrementBtn = document.getElementById("inc");
const decrementBtn = document.getElementById("dec");
const resetBtn = document.getElementById("reset");
incrementBtn.addEventListener("click", () => {
    count++;
    countValue.textContent = count;
    console.log("Increment button clicked. Count:", count);
});

decrementBtn.addEventListener("click", () => {
    count--;
    countValue.textContent = count;
    console.log("Decrement button clicked. Count:", count);
});

resetBtn.addEventListener("click", () => {
    count = 0;
    countValue.textContent = count;
    console.log("Reset button clicked. Count reset to 0");
});

incrementBtn.addEventListener("mouseenter", () => {
    console.log("Mouse hovered on Increment button");
});

decrementBtn.addEventListener("mouseenter", () => {
    console.log("Mouse hovered on Decrement button");
});

resetBtn.addEventListener("mouseenter", () => {
    console.log("Mouse hovered on Reset button");
});

let balance = 5000;
function bankTransfer(amount) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (amount <= balance) {
                balance -= amount;
                resolve(`Transfer successful! Remaining balance: ₹${balance}`);
            } else {
                reject("Transfer failed! Insufficient balance.");
            }
        }, 2000); 
    });
}
function transferMoney() {
    const amount = Number(document.getElementById("amount").value);
    const result = document.getElementById("result");

    bankTransfer(amount)
        .then((successMessage) => {
            result.textContent = successMessage;
            result.style.color = "green";
        })
        .catch((errorMessage) => {
            result.textContent = errorMessage;
            result.style.color = "red";
        });
}

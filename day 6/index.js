let form = document.getElementById("transferForm");
let amountInput = document.getElementById("amount");

let tot = 5000; 

function transfermoney(amount) {
    return new Promise((resolve, reject) => {
        document.write("Processing...");

        setTimeout(() => {
            if (amount <= tot) {
                tot -= amount;
                resolve("Transaction successful. Balance: " + tot);
            } else {
                reject("Insufficient balance");
            }
        }, 2000);
    });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let amount = Number(amountInput.value);

    transfermoney(amount)
        .then(msg => document.write(msg))
        .catch(msg => document.write(msg));
});
async function transaction()
{
    try{
    await transfermoney(event)
    }
    catch{
        document.write("internal server error",err); 
    }
}
async function transaction() {
    try{
        await validation();
        await transfermoney(event);
    }
    catch(err){
        document.write("internal server error",err)
    }
    finally{
        console.log("working")
    }
}
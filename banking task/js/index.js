let transferbtn=document.getElementById("transferbtn");
let balancetxt=document.getElementById("balance");
document.getElementById("transferbtn").addEventListener("click",amounttransfer);
let tot=3000;
balancetxt.textContent="balance Amount: ₹"+tot;
function checkbalance(amount){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            if(amount<=tot){
            tot=tot-amount;
            resolve("successfull Transaction");
        }
        else{
            reject("insuffecient balance");
        }
        }, 2000);
    });
}
async function amounttransfer(){
    let amount = Number(document.getElementById("money").value);
    let result = document.getElementById("result");
    transferbtn.disabled=true;
    result.textContent="Processing...⏳";
    try{
        let message=await checkbalance(amount);
        result.textContent=message;
        balancetxt.textContent="balance Amount: ₹"+tot;
    }
    catch(message){
        result.textContent=message;
    }
    transferbtn.disabled=false;
}

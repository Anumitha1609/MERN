// import { useState } from "react";
function UsestateEff(){
    // const [num,setnum]=useState(2);
    let isActive = true;
    return(
        <>
        {/* <h3>We got number: {num}</h3> */}
        <button onClick={()=>{
            isActive? alert("button Clicked"):console.log("Clicked")}}>Click</button>
        </>
    )
}
export default UsestateEff;
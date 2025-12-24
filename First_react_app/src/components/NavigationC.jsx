import { useState } from "react";
function NavigationC(){
    const setPage = useState("");
    function display(){
        setPage("/");
    }
    return(
        <>
        <p>Inside About</p>
        <button onClick={display()}>About</button>
        </>
    );
}
export default NavigationC;
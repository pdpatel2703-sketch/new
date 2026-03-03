import React from "react";
import { useNavigate } from "react-router-dom";
function Ho(){
    let nav=useNavigate()
    return(
        <div>
Home
<br/>
<button onClick={()=>{
    nav("/About")
}}>Move to About</button>
        </div>
    )
}
export default Ho
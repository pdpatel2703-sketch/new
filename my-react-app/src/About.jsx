import React from "react";
import { useNavigate } from "react-router-dom";
function Ab(){
    let navigate=useNavigate()
    return(
        <div>
                About
                <br/>
                <button onClick={()=>{
                        navigate("/Home")
                }}>Move to Home</button>
        </div>
    )
}
export default Ab
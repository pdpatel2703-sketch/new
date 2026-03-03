import React from "react";
import { useNavigate } from "react-router-dom";
function Home(){
    let Navigate=useNavigate()
    return(
        <div>
            Home
            <button onClick={()=>{
                Navigate("/MainRoute")
            }}>move to main</button>

        </div>
    )
}
export default Home
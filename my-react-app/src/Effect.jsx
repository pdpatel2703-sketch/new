import React, { useEffect } from "react";

function USEEFFECT(){
    const [color,setcolor]=React.useState("red")
    useEffect(()=>{
    console.log("useeffect call")
},[])
    return(
        <div>
            <button style={{background:color}} onClick={()=>{
                    setcolor(color==="red" ? "blue":"red" )
            }}>change color</button>
        </div>
    )
}
export default USEEFFECT
import React from "react";
import UseCalc from "./Customhuk";
function Cust(){
   const [a,seta,b,setb,ans,setans,sum,sub]=UseCalc()
    return(
        <div>
            <input type="text" placeholder="enter number1" onChange={(e)=>{
                seta(parseInt(e.target.value))
            }} ></input><br/>
            <input type="text" placeholder="enter number2" onChange={(e)=>{
                setb(parseInt(e.target.value))
            }} ></input><br/>
            <button onClick={()=>{
                sum()
            }}>Sum</button>
             <button onClick={()=>{
               sub()
            }}>Sub</button>
            {ans}
        </div>
        
    )
}
export default Cust;
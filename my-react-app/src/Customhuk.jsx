import React from "react";
 function UseCalc()
 {
    const [a,seta]=React.useState(0)
    const[b,setb]=React.useState(0)
    const[ans,setans]=React.useState(0)
 
 const sum=()=>{
    setans(a+b)
 }
 const sub=()=>{
    setans(a-b)
 }
 return[a,seta,b,setb,ans,setans,sum,sub]
}
 export default UseCalc;
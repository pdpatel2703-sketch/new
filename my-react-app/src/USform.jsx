import React, { useEffect } from "react";
function Form(){
    const [name,setname]=React.useState("")
    const [pass,setpass]=React.useState("")
    useEffect(()=>{
       let datan=localStorage.getItem("name")
       let datap=localStorage.getItem("pass")
       setname(datan)
       setpass(datap)
    },[])

    return(
        <center>
        <div className="us">
            <label>name</label>
            <input type="text" onChange={(e)=>{
                    setname(e.target.value)
            }}value={name?name:""}></input>
            <br/>
             <label>pass</label>
            <input type="text" onChange={(e)=>{
                    setpass(e.target.value)
            }}value={pass?pass:""}></input>
            <br/>
            <button onClick={(e)=>{
                // localStorage.setItem("name",name)
                // localStorage.setItem("pass",pass)
                 localStorage.setItem(name,pass)
                setname("")
                setpass("")
            }}>submit</button>

        </div>
        </center>
    )
}
export default Form;
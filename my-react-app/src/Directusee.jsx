import React, { useEffect } from "react";

function Dir(){
     const [name,setname]=React.useState("")
    const [pass,setpass]=React.useState("")
     useEffect(()=>{
           const datan=localStorage.getItem("name")
           const  datap=localStorage.getItem("pass")
           setname(datan)
           setpass(datap)
          
        },[])
    return(
        <div>
            <div className="us">
            <label>name</label>
            <input type="text" name="name" value={name?name:""} onChange={(e)=>{
                    setname(e.target.value)
            }}></input>
            <br/>
             <label>pass</label>
            <input type="text" name="pass" value={pass?pass:""} onChange={(e)=>{
                    setpass(e.target.value)
            }}></input>
            <br/>
            <button onClick={(()=>{
                localStorage.setItem("name",name)
                localStorage.setItem("pass",pass)
                
                setname("")
                setpass("")
            })}>submit</button>

        </div>
        
            
        </div>

    )
}
export default Dir;
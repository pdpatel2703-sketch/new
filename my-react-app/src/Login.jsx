import React from "react";
import Regiform from "./Regiform";
import { Navigate } from "react-router-dom";
function Log(props){
    
     let [name,setname]=React.useState("")
      let [pass,setpass]=React.useState("")
         let[reg,setreg]=React.useState("true")
    return(
        <div>
            
            <div className="log" style={{border:"1px solid black",marginTop:"10px"}}>
               <center> <b><label>login form</label></b>
                <br/></center>

                <center><label style={{marginTop:"50px"}}>name:</label>
                <input type="text" onChange={(e)=>{
                    setname(e.target.value)

                }}/>
                <br/>
                <br/>
                <label>passeord:</label>
                <input type="text" onChange={(e)=>{
                    setpass(e.target.value)
                }}/>
                <br/>
                <br/>
                </center>
                <center><button onClick={(e)=>{
                        console.log(name,pass)
                        localStorage.setItem("name",name)
                        localStorage.setItem("password",pass)
                       
                }}>Login</button>
                <br/>
                <br/>
                <a>Not a user?</a>
                <br/>
                <br/>
                <button onClick={()=>{
                    props.gotoregister
                        setreg(true)
                }}>Register</button></center>
                {reg==true?<Regiform/>:Regiform}
            </div>
        </div>
    )

}
export default Log;
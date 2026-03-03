import React from "react";
import Login from "./login"
function Regiform(props){
        let [name,setname]=React.useState("")
         let [cno,setcno]=React.useState("")
        let [email,setemail]=React.useState("")
             let [ad,setad]=React.useState("")
             let [pass,setpass]=React.useState("")
             let [cpass,setcpass]=React.useState("")
             let [log,setlog]=React.useState('true')
    return(
    <div className="regh">
        
           <center><div className="reg"> 
               <center><b><u> <nav>Registration form</nav></u></b></center>
               <br/>
                <label>name:</label>
                <input type="text" onChange={(e)=>{
                    setname(e.target.value)
                }}/><br/>
                <br/>
                <label>contact number:</label>
                <input type="text" onChange={(e)=>{
                    setcno(e.target.value)
                }}/><br/><br/>
                <label>email:</label>
                <input type="text" onChange={(e)=>{
                    setemail(e.target.value)
                }}/><br/><br/>
                <label>Address:</label>
                <input type="text" onChange={(e)=>{
                    setad(e.target.value)
                }}/><br/><br/>
                <label>password:</label>
                <input type="text" onChange={(e)=>{
                    setpass(e.target.value)
                }}/>
                <br/>
                <br/>
                <label>confirm password:</label>
                <input type="text" onChange={(e)=>{
                    setcpass(e.target.value)
                }}/>
                <br/>
                <br/>
                <center>
                <button onClick={(e)=>{
                    console.log(name,cno,email,ad,pass,cpass)
                    localStorage.setItem("name",name)
                    localStorage.setItem("contact no",cno)
                    localStorage.setItem("email",email)
                    localStorage.setItem("address",ad)
                    localStorage.setItem("password",pass)
                    localStorage.setItem("confirm pass",cpass)
                    
                }}>Register</button><br/><br/>
                <a>Already User?</a>
                <br/>
                <br/>
                <button onClick={()=>{
                    props.gotologin
                         setlog(true)
                }}>Login</button>
                  {log==true?<Login/>: Login}  
                </center>
            </div>
            </center> 
    </div>
    )
   
            
}
export default Regiform;
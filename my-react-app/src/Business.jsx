import React from "react";
import Img1 from "./plogo.png"
import Img2 from "./glogo.png"
import Img3 from "./Wlogo1.png"
import Img4 from "./alogo.png"
import Img5 from "./perlogo.png"
import Img6 from "./clogo.png"


function Bis(){
    let [name,setname]=React.useState("")
    let [cno,setcno]=React.useState()
    let [email,setemail]=React.useState("")
    let [ad,setad]=React.useState("")
    let[per,setper]=React.useState("")
    let[value,setvalue]=React.useState("")
    const output=()=>{
    const result = localStorage.getItem(name);
    console.log(result)
  };
    return(
        
        <div className="bismain">
            <navbar> <center><b>Business card </b></center></navbar>
            
           <div className="bis"  > 
        <img src={Img6} className="" style={{width:"30px"}}></img>
            
            {/* <label>name</label> */}
            <img src={Img1}  className="biss" style={{width:"30px"}}></img>
            <input type="text"  onChange={(e)=>{
               setname(e.target.value)
            }}value={name}/>
            <br/>
            {/* <label>Contact No:</label> */}
            <img src={Img2} className="bishead" style={{width:"30px"}}></img>
            <input type="text" onChange={(e)=>{
                    setcno(e.target.value)
            }}value={cno}/>
            <br/>
            {/* <label>email id:</label> */}
            <img src={Img3}  className="bishead" style={{width:"30px"}}></img>
            <input type="text" onChange={(e)=>{
                    setemail(e.target.value)
            }}value={email}/>
            <br/>
            {/* <label>
                address:
            </label> */}
            <img src={Img4} className="bishead" style={{width:"30px"}}></img>
            <input type="text" onChange={(e)=>{
                    setad(e.target.value)
            }}value={ad}/>
            <br/>

            <img src={Img5} className="bishead" style={{width:"30px"}}></img>
            <input type="text" onChange={(e)=>{
                    setper(e.target.value)
            }}value={per}/>
            <br/>
            
            
            
            <button  className="bislast" onClick={(output)=>{
                
                    console.log(name,cno,email,ad)

            }}>submit</button>

 {value && <p>Output: {value}</p>}

           </div>
           
           
           

        
  
        </div>


    
    )
}
export default Bis;
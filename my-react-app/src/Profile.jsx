
import React from "react";
import Img1 from "./clogo.png"
import Img2 from "./perlogo.png"
import Img3 from "./plogo.png"
import Img4 from "./glogo.png"
import Img5 from "./Wlogo1.png"
import Img6 from "./alogo.png"
import { usePDF } from "react-to-pdf"
function B(){
     let [name,setname]=React.useState("")
     let [cno,setcno]=React.useState()
    let [email,setemail]=React.useState("")
         let [ad,setad]=React.useState("")
         let[per,setper]=React.useState("")
         let[out,setout]=React.useState([])
         let[data,setdata]=React.useState()
const{toPDF,targetRef}=usePDF({filename:"page.pdf"});
         
    return(
    <div className="row" style={{marginInlineStart:"90px" }}>  <div className="col-md-6">
        <div className="bbbb" style={{border:"1px solid black"}} >
<navbar className="nav"> <center><b><u>Business card </u></b></center></navbar>
<div className="bbdiv">

</div>
            <div >

            
                      <img src={Img1}  
                       style={{width:"80px" , marginInlineStart:"25px", color:"darkblue"}}></img>
                   <b className="img">Priyanshi Jakasaniya  </b>     
                     
                     
            </div>
            <div>
                 <img src={Img2}  className="bishead" style={{width:"30px"}}></img>
                    <input type="text" placeholder="enter name" onChange={(e)=>{
                        setname(e.target.value)
                    }}value={name?name:""}/>
                    <br/>
                <img src={Img3} className="bishead" style={{width:"30px"}}></img>
                <input type="text"  placeholder="enter contact no" onChange={(e)=>{
                            setcno(e.target.value)
                }}value={cno?cno:""}/>
                <br/>
                <img src={Img4} className="bishead" style={{width:"30px"}}></img>
                <input type="text" placeholder="enter emial-id" onChange={(e)=>{
                            setemail(e.target.value)
                }}value={email?email:""}/>
                <br/>
                <img src={Img5} className="bishead" style={{width:"30px"}}></img>
                <input type="text" placeholder="enter website name" onChange={(e)=>{
                            setad(e.target.value)
                }}value={ad?ad:""}/>
                <br/>
                <img src={Img6} className="bishead" style={{width:"30px"}}></img>
                <input type="text" placeholder="enter address" onChange={(e)=>{
                            setper(e.target.value)
                }}value={per?per:""}/>
                <br/>
                <button  className="bislast" onClick={()=>{
                   setout([...out,{name,cno,email,ad,per}])
                   console.log(name,cno,email,ad,per)
                   name("")
                   cno("")
                   email("")
                   ad("")
                   per("")
                }}>submit</button>

               

            </div>

        </div>
        </div>
        
{/* <button  className="btn" onClick={()=>toPDF()}>Download</button>  */}
       

 {out.map((val,index)=>(
//   <div key={index}>
//   <h1>{val.name}</h1>
//   <h2>{val.cno}</h2>
//   <h3>{val.email}</h3>
//   <h4>{val.ad}</h4>
//   <h1>{val.per}</h1>
  
// </div>
<>
<div className="col-md-6 "  ref={targetRef} >
  <div className="col-md-1 "  >
    
     <div className="bis"  style={{border:"1px solid black"}}/>
     
      <img src={Img1}  style={{marginTop:"-300px",marginInlineStart:"150px"}}></img>
                        
  </div>
  <div className="bis" key={index}  style={{border:"1px solid black"}}>
    {/* <img src={Img1} style={{width:"80px" , marginInlineStart:"25px", color:"darkblue"}}></img> */}
                   {/* <b className="img">Priyanshi Jakasaniya  </b>  */}
                   <center><div><img src={Img2}  className="bisout" style={{marginTop:"70px",marginInlineStart:"15px"}} ></img>
                   <p>{val.name}</p></div></center>
                   <div><center><img src={Img3}  className="bisout"></img>
                   <h6>{val.cno}</h6></center></div>
                   <div><center><img src={Img4}  className="bisout" ></img>
                   <h6>{val.email}</h6></center></div>
                   <div><center><img src={Img6}  className="bisout" ></img>
                   <h6>{val.ad}</h6></center></div>
                  
  </div>
    
</div>
  </>
))} 
        </div>
       
      
    )
}
export default B;
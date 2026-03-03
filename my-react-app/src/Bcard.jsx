import React from "react";
import Img1 from "./clogo.png"
import Img2 from "./perlogo.png"
import Img3 from "./plogo.png"
import Img4 from "./glogo.png"
import Img5 from "./Wlogo1.png"
import Img6 from "./alogo.png"
function B(){
     let [name,setname]=React.useState("")
     let [cno,setcno]=React.useState("")
    let [email,setemail]=React.useState("")
         let [ad,setad]=React.useState("")
         let[per,setper]=React.useState("")
         let[out,setout]=React.useState([])
         

         
    return(
        <div>
        <div className="bis">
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
                    }}value={name}/>
                    <br/>
                <img src={Img3} className="bishead" style={{width:"30px"}}></img>
                <input type="text"  placeholder="enter contact no" onChange={(e)=>{
                            setcno(e.target.value)
                }}value={cno}/>
                <br/>
                <img src={Img4} className="bishead" style={{width:"30px"}}></img>
                <input type="text" placeholder="enter emial-id" onChange={(e)=>{
                            setemail(e.target.value)
                }}value={email}/>
                <br/>
                <img src={Img5} className="bishead" style={{width:"30px"}}></img>
                <input type="text" placeholder="enter website name" onChange={(e)=>{
                            setad(e.target.value)
                }}value={ad}/>
                <br/>
                <img src={Img6} className="bishead" style={{width:"30px"}}></img>
                <input type="text" placeholder="enter address" onChange={(e)=>{
                            setper(e.target.value)
                }}value={per}/>
                <br/>
                <button  className="bislast" 
                onClick={()=>{
 setout([...out,name,cno,email,ad,per])
                   console.log(name,cno,email,ad,per)
                }}>submit</button>


            </div>
</div>

 {/* //output */}
 <div>
{out.map((val)=>{
 <div class="wrapper">
 
  <main class="main">
    <section class="first">
      <div id="front" class="card">
        <div class="top"></div>
        <div class="logo">
          <div class="symbol">
            <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 60 60" style="enable-background:new 0 0 60 60;" xml:space="preserve">
      <polygon  class="hexagon" points="54.5,43.9 30,57.8 5.5,43.9 5.5,16.1 30,2.2 54.5,16.1 "/>
</svg>
          </div>
          <h1> <span>Company</span> Name</h1>
          <h2>Slogan of the company goes here</h2>
        </div>
        <div class="bottom">
          <div class="inner-div"></div>
        </div>
      </div>
    </section>
    
    <section>
      <div id="back" class="card">
        <div class="top"> 
        </div>
        <div class="mid">
          <div class="inner-div">
            <h1 class="designer typography">Dwayne<span> Clark</span></h1>
            <h2 class="title typography">Graphic Designer</h2>
            <div class="icons">
              <div class="icon"><i class="fa fa-envelope"></i><span>{val.name}</span></div>
              <div class="icon"><i class="fa fa-home"></i><span>{val.cno}<br /> </span></div>
              <div class="icon"><i class="fa fa-globe"></i><span>{val.email}</span></div>
            </div>
            
          </div>
        </div>
        <div class="bottom">
          <div class="inner-div"></div>
        </div>
      </div>
    </section>
  </main>

  <footer>
  </footer>
</div>
})}
</div>
  </div>     
    )
}

export default B;
import React from "react";

import Page11 from "./Page11"
import Page12 from "./Page12"
import Page13 from "./Page13"
import Page14 from "./Page14"
function P(){
    const [page,setpage]=React.useState(true)
   const gotopage11=()=>setpage(true);
  const gotopage=()=>setpage(false);

    return(
            <div>
                <p>page1..............</p>
                <button onClick={()=>{

                }}></button>
                <p>page2..............</p>
                <button onClick={()=>{

                }}></button>
                <p>page3..............</p>
                <button onClick={()=>{

                }}></button>
                <p>page4..............</p>
                <button onClick={()=>{

                }}></button>
                {page ? <Page gotopage11={gotopage11}/>:<Regiform gotologin={gotologin}/>}; 
                
            </div>
    )
}
export default P;
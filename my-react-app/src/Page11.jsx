import React from "react";
function P11([pageno]){
    return(
            <div>
                page1
                <input type="button" value={"goto main index"} onClick={()=>pageno(0)}/>
            </div>
            
    )
}
export default P11;
import React from "react";
function P13([pageno]){
    return(
            <div>
                page3
                <input type="button" value={"goto main index"} onClick={()=>pageno(0)}/>
            </div>
    )
}
export default P13;
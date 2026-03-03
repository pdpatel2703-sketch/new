import React from "react";
function P14([pageno]){
    return(
            <div>
                page4
                <input type="button" value={"goto main index"} onClick={()=>pageno(0)}/>
            </div>
    )
}
export default P14;
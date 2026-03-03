import React from "react";
function P12([pageno]){
    return(
            <div>
                page2
                <input type="button" value={"goto main index"} onClick={()=>pageno(0)}/>
            </div>
    )
}
export default P12;
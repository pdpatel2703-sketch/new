import React, { createContext } from "react";
import user from "./createcontex";
function B(){
    let data=createContext(user)
    return(
        <div>
            hello
{data}
        </div>
    )
}
export default B;

import React from "react";
import { Navigate } from "react-router-dom";
function PR(){
    const isAuth=()=>{
        return true
    }
    return(
        <div>
             {isAuth()?props.children:<Navigate to="/"/>}
        </div>
    )
}
export default PR;
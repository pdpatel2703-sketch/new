

import React,{useCallback,useState} from "react";
import Usecallbackbutton from "./Usecallbackbutton";
import Usecallbackvalue from "./Usecallbackvalue";

function Usecallbackmain(){
    const [age,setage]=React.useState(10)
    const [salary,setsalary]=React.useState(25000)
    const inage=useCallback(()=>{
        setage(age+1)
    },[age])
    const insalary=useCallback(()=>{
        setsalary(salary+1000)
    },[salary])
    return(
        <div>
            
            <Usecallbackbutton value={inage} text="age"/>
            <Usecallbackvalue value={age} text="age"/>
            <Usecallbackbutton value={insalary} text="salary"/>
            <Usecallbackvalue value={salary} text="salary"/>
            
        </div>
    )
}
export default Usecallbackmain;
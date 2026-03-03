import React from "react";
function Resum(props){
  console.log("props",props)
  const{course}=props
    return(
      
      <div>
        <center> <div className="he"><b><u>RESUME {props.namee} 
          select course {props.course}
          {course}</u></b></div></center> 
        
      </div>
    )
}
export default Resum;
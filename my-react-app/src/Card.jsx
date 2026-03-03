import React from "react";

function Card(){
    let arr=[
        {name:"a",cost:10},
        {name:"b",cost:45},
        {name:"c",cost:100},
        {name:"d",cost:40},
    ]
    return(
        <div className="caa">
        <div className="card" style={{width:"100px"}}>
        <div className="card-body">
        </div>
            {arr.map((val)=>(
                <div>
                    <p>{val.name}</p>
                    <p>{val.cost}</p>
                </div>

            ))}
            

        </div>
        </div>
        
  

    )
}
export default Card;
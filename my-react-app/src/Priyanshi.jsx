import React from "react";
function Priyanshi(){
    let arr=[
        {name:"a",cost:10},
        {name:"b",cost:45},
        {name:"c",cost:100},
        {name:"d",cost:40},

    ]
    return(
       <table>
        <tr>
            <th>
                name
            </th>
            <th>
                cost
            </th>
        </tr>
        
       { arr.map((val)=>(
        <tr>
            <td>
               { val.name}
            </td>
            <td>
            {  val.cost}
            </td>
        </tr>
        
    )) }       
       </table>

       
    )
     

   
}
export default Priyanshi;
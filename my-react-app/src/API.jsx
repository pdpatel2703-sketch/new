import axios, { Axios } from "axios";
import React from "react";

function API(){
    const [data,setdata]=React.useState([])
    
return(
        <div>
            <div>
            <button onClick={()=>{
                axios.get("https://fakestoreapi.com/products")
                .then((res)=>{
                    console.log("response",res)
                    setdata(res.data)
                })
                .catch((err)=>{
                        console.log("error",err)
                })
            
            }}>get data </button>
        </div>
        {data.map((val)=>
           (
            <div>

            <h1>{val.tital}</h1>
            <h2>{val.price}</h2>
           
            <h1>{val.description}</h1>
            </div>)
        )}
        
        </div>
        
    )
}
export default API
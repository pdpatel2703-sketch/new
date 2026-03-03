import axios from "axios";
import React from "react";
function Api(){
    const [data,setdata]=React.useState([])
    const handalchange = (e)=>{
        setdata({...data,[e.target.value]:e.target.value})
    }
    return(
      <center>  <div className="api">
            <label>name:</label>
            <input type="text" className="apitext" onChange={(e)=>{
                handalchange(e)
            }}></input>
            <br/>
            <br/>
            <label>tital:</label>
            <input type="text" className="apitext" onChange={(e)=>{
                handalchange(e)
            }}></input>
            <br/>
            <br/>
            <label>description:</label>
            <input type="text"className="apitext" onChange={(e)=>{
                handalchange(e)
            }}></input>
            <br/>
            <br/>
            <label>price:</label>
            <input type="text" className="apitext" onChange={(e)=>{
                handalchange(e)
            }}></input>
            <br/>
            <br/>
            <label>category:</label>
            <input type="text"className="apitext" onChange={(e)=>{
                handalchange(e)
            }}></input>
            <br/>
            <br/>
            <button onClick={(e)=>{
                axios.post('https://fakestoreapi.com/products',data)
                .then((res)=>{
                    console.log("response",res)
                })
                .catch((err)=>{
                        console.log("error",err)
                })
                console.log(data)
            }}>button post</button>
            <button onClick={(e)=>{
                console.log(data)
                axios.put('https://fakestoreapi.com/products/1',data)
                                .then((res)=>{
                    console.log("response",res)
                })
                .catch((err)=>{
                        console.log("error",err)
                })
            }}>button put</button>
            <button onClick={(e)=>{
                axios.delete('https://fakestoreapi.com/products/7',data)
                .then((res)=>{
                    console.log("response",res)
                })
                .catch((err)=>{
                        console.log("error",err)
                })

            }}>button delete</button>

        </div></center>
    )
}
export default Api;
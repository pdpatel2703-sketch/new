import React from "react";
function Local(){
     let[name,setname]=React.useState('')
    let[password,setpassword]=React.useState()
    return(
        <div>
            <label>name</label>
            <input type="text" onChange={(e)=>{
                setname(e.target.value)
            }}/>
            <br/>
            <label>
                password
            </label>
            <input type="text" onChange={(e)=>{
                setpassword(e.target.value)
            }}/>
            <br/>
            <button onClick={(e)=>{
                localStorage.setItem("name",name)
                localStorage.setItem("password",password)

            }}>setItem</button>
            <br/>
            <button onClick={()=>{
                let dataname=localStorage.getItem("name")
                let datapass=localStorage.getItem("password")
                console.log("get data",dataname,datapass)
            }}>getItem</button>
            <button onClick={()=>{
               let dataname1=localStorage.removeItem("name")
                let datapass1=localStorage.removeItem("password")
                console.log("remove item",dataname1,datapass1)
            }}>remove Item</button>
            <button onClick={()=>{
                localStorage.clear()
            }}>clear</button>
        </div>

    )

}
export default Local;
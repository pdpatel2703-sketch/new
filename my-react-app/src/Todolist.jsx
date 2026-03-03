import React from "react";
function td(){
    const[name,setname]=React.useState("")
    const[number,setnumber]=React.useState("")
    const[data,setdata]=React.useState([])
    const[id,setid]=React.useState("")
    const handledelete=(index)=>{
        let data1=[...data];
        let delet=data1.splice(index,1);
        console.log("delete record",delet)
        setdata(data1)
    }
    return(
        <div>
        <div>
            <label>enter name</label>
           <input  type="text" onChange={(e)=>{
                setname(e.target.value);
           }}></input>
           <br/>
           <label>enter number</label>
            <input  type="text" onChange={(e)=>{
                setnumber(e.target.value);
           }}></input>
           <br/>
           <button onClick={()=>{
            console.log(data)
            setdata([...data,{name,number}])
            setid(id+1)
           }}>add</button>
           <button onClick={handledelete}>delete</button>
        </div>
        
            {data.map((val)=>(
                <div>
                <h2>{val.id}</h2>
                <h2>{val.name}</h2>
                <h2>{val.number}</h2>
                </div>
            )
                
                
            )}
        </div>
        
    )
}
export default td;
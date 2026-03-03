import React from "react";
function Demo(){
    // const handleChange=(event)=>{
    //     console.log(event.target.name)
    // }
    // var x=1
    let[name,setname]=React.useState('')
    let[gender,setgender]=React.useState("female")
    let[color,setcolor]=React.useState("black")
    let[hobbies,sethobbies]=React.useState(["dance"])
    const handleChange=(e)=>{
        console.log("event",e.target.value);
        let arr=hobbies;
        if(arr.includes(e.target.value)){
            arr.splice(arr.indexOf(e.target.value),1)
        }
        else
        {
            arr.push(e.target.value);
        }
        sethobbies(arr);
    }

    return(
         
         <div>
            <label>name</label>
            <input onChange={(e)=>{
                setname(e.target.value)
            }}
            value={name?name:""}/>
            <br/>
            <label>Gender</label>
            <select onChange={(e)=>{
                setgender(e.target.value)
            }}
            value={gender}>
                <option>male</option>
                <option>female</option>
            </select>
            <br/>


            
            
           

            <label>Favourit color</label>
            <label>pink</label>
            <input type="radio" name="color1" value="pink" onChange={(e)=>{
                    setcolor(e.target.value)
            }}checked={color=="pink"}/>
            <label>black</label>
            <input type="radio" name="color2" value="black"onChange={(e)=>{
                 setcolor(e.target.value)
            }}checked={color=="black"}/>
            <label>blue</label>
            <input type="radio" name="color3" value="blue" onChange={(e)=>{
                 setcolor(e.target.value)
            }}
            checked={color=="blue"}/>
            <br/>


            
            <input type="checkbox" value="writting" onChange={handleChange} />
           <label>writting</label>
            
             <input type="checkbox" value="reading" onChange={handleChange} />
            <label>Reading</label>
             <input type="checkbox" value="dance" onChange={handleChange} checked={hobbies.includes("dance")}/>
             <label>dance</label>

             <button onClick={()=>{
                console.log(name,gender,color,hobbies);
            }}>submit

            </button>
            
            </div>     
         

    
 

       
    )
}
export default Demo;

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
    const handleChange=(e,type)=>{
        if(type=="name")
        {
            setname(e.target.value)
        }
        else if(type=="gender")
        {
            setgender(e.target.value)
        }
        else if(type=="color")
        {
            setcolor(e.target.value)
        }
        else
        {
            sethobbies(e.target.value)
        }
    }

    return(
         
         <div>
            <label>name</label>
            <input type="text" value={name?name:""} onChange={(e)=>{
                handleChange(e,"name")
            }}
            />
            <br/>
             <label>Gender</label>
            <select onChange={(e)=>{
               handleChange(e,gender)
            }}
            value={gender}>
                <option>male</option>
                <option>female</option>
            </select>
            <br/> 


            
            
           

            <label>Favourit color</label>
            <label>pink</label>
            <input type="radio" name="color1" value="pink" onChange={(e)=>{
                   handleChange(e,"color")
            }}checked={color=="pink"}/>
            <label>black</label>
            <input type="radio" name="color2" value="black"onChange={(e)=>{
                 handleChange(e,"color")
            }}checked={color=="black"}/>
            <label>blue</label>
            <input type="radio" name="color3" value="blue" onChange={(e)=>{
                
                handleChange(e,"color")
            }}
            checked={color=="blue"}/>
            <br/>


            
            <input type="checkbox" value="writting" onChange={handleChange}/>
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
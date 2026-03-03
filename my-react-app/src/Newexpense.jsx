import React from "react";
function Expense(){
    const [data,setdata]=React.useState([])
    // const [data1,setdata1]=React.useState([])
    const handalchange = (e)=>{
        setdata({...data,[e.target.value]:e.target.value})
    }
    const handledelte = (index) => {
        let newdata = [...data]
        let deleteitem = newdata.splice(index, 1)

        console.log("delete record", deleteitem)
    //     set;
    return(
        <div>
            <div className="expense">
                <b><u><center><navbar>EXPENSE TRACKER</navbar></center></u></b>
                <center>
                    <br />
                    <label className="exlable">Expense name:</label>
                    <input type="text"
                    value={name?name:''}
                    onChange={(e) => {
                        handalchange(e)
                    }} />

                    <br />
                    <br />
                    <label className="exlable">Expense type</label>
                    <select value={type?type:""} onChange={(e) => {
                        handalchange(e)
                    }}
                    >
                        <option>credit</option>
                        <option>debit</option>
                    </select>
                    <br />
                    <br />
                    <label className="exlable">Expense Amount</label>
                    <input type="text" value={amt?amt:""} onChange={(e) => {
                        handalchange(e)
                    }} />
                    <br />
                    <br />
                    <label className="exlable">Expense Description</label>
                    <input type="text" value={des?des:""} onChange={(e) => {
                        handalchange(e)
                    }} />
                    <br />
                    <br />
                    <button onClick={(e) => {
                        console.log(data);
                        setdata([...data1, { id, name, type, amt, des }])
                        setid(id + 1)
                        setname("");
                        setamt("");
                        settype("");
                        setdes("");
                    }}>ADD</button>
                </center>



            </div>
            

        </div>
    )
}
}
export default Expense;
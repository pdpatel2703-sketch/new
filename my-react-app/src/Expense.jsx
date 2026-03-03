import React from "react";
function EX() {
    const [name, setname] = React.useState("");
    const [type, settype] = React.useState("");
    const [amt, setamt] = React.useState("");
    const [des, setdes] = React.useState("");
    const [data, setdata] = React.useState([]);
    const [id, setid] = React.useState(1);
    const handledelte = (index) => {
        let newdata = [...data]
        let deleteitem = newdata.splice(index, 1)

        console.log("delete record", deleteitem)
        setdata(newdata)


    }
return (
        <div>
            <div className="expense">
                <b><u><center><navbar>EXPENSE TRACKER</navbar></center></u></b>
                <center>
                    <br />
                    <label className="exlable">Expense name:</label>
                    <input type="text"
                    value={name?name:''}
                    onChange={(e) => {
                        setname(e.target.value)
                    }} />

                    <br />
                    <br />
                    <label className="exlable">Expense type</label>
                    <select value={type?type:""} onChange={(e) => {
                        settype(e.target.value)
                    }}
                    >
                        <option>credit</option>
                        <option>debit</option>
                    </select>
                    <br />
                    <br />
                    <label className="exlable">Expense Amount</label>
                    <input type="text" value={amt?amt:""} onChange={(e) => {
                        setamt(e.target.value)
                    }} />
                    <br />
                    <br />
                    <label className="exlable">Expense Description</label>
                    <input type="text" value={des?des:""} onChange={(e) => {
                        setdes(e.target.value)
                    }} />
                    <br />
                    <br />
                    <button onClick={(e) => {
                        console.log(data);
                        setdata([...data, { id, name, type, amt, des }])
                        setid(id + 1)
                        setname("");
                        setamt("");
                        settype("");
                        setdes("");
                    }}>ADD</button>
                </center>



            </div>
            <div className="extbl">
                <table border="1" cellPadding={"5"} cellSpacing={"0"} style={{ width: "550px" }}>
                    <tr>
                        <th>ID</th>
                        <th>EXPENSE NAME</th>
                        <th>TYPE</th>
                        <th>AMOUNT</th>
                        <th>DESCRIPTION</th>
                        <th>button</th>
                        <th>button</th>
                    </tr>

                
                          <td>
                            {data.map((val) => (
                                <h6> {val.id}</h6>

                            ))}

                        </td>

                        <td>
                            {data.map((val) => (
                                <h6> {val.name}</h6>

                            ))}


                        </td>
                        <td>
                            {data.map((val) => (
                                <h6> {val.type}</h6>
                            ))}
                        </td>
                        <td>
                            {data.map((val) => (
                                <h6> {val.amt}</h6>
                            ))}
                        </td>
                        <td>
                            {data.map((val) => (
                                <h6> {val.des}</h6>
                            ))}
                        </td> 
                        
 

    {/* {data.map((val)=>(
        <tr key={val.id}>
        <td>{val.name}</td>
        <td>{val.amt}</td>
            <tr/>
        
    ))}
  */}

                        <td>
                            {data.map((val) => (<button onClick={() => {



                            }}>Update</button>))}
                        </td>
                        <td>
                            {data.map((val) => (<button onClick={handledelte}>DELETE</button>))}
                        </td>

                    
                </table>
            </div>
        </div>

    )
}
export default EX;
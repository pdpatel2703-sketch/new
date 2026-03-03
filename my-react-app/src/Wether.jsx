import React from "react";

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from "axios";
function Wh(){
    const[data,setdata]=React.useState("")
    const [city,setcity]=React.useState([])
    return(
        <div>
          <div>
           <b><u> <navbar>WETHER</navbar></u></b>
             <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      
      <TextField id="standard-basic" label="enter city name" variant="standard" onChange={(e)=>{
        setdata(e.target.value)
      }}/>
    </Box>
     <Stack spacing={2} direction="row">
      
      <center><Button variant="contained" onClick={(e)=>{
        console.log(data)
        let apiKey = '5f114b623b2c42d49c3102625230807'
      axios.get(`http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${data}&aqi=no`)
              .then((res)=>{
                    console.log("response",res.data)
                    console.log(res.data.current.temp_c)
                    console.log(res.data.current.temp_f)
                    setcity(res.data.current)
                  })
              .catch((err)=>{
                        console.log("error",err)
                })
      }}>submitt</Button></center>
      
    </Stack>
            

        </div>
        
        <p>Temperature in celsius:{city.temp_c}</p>
        <p>Temperature in celsius:{city.temp_f}</p>
        <div></div>

        </div>

    )
}
export default Wh;
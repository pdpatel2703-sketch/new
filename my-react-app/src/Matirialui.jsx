import React from "react";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';

function MUI(){
     const [age, setAge] = React.useState('');
      const [checked, setChecked] = React.useState(true);

  const handleChange = (event) => {
    setAge(event.target.value);
  
  const handleChange = (event) => {
    setChecked(event.target.checked);
  }
}
  
    
    return(
       <div>
         <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      
      <TextField id="standard-basic" label="Enter name" variant="standard" />
      <br/>
      <TextField id="standard-basic" label="Enter Contact No" variant="standard" />
      <br/>
      <TextField id="standard-basic" label="Enter E-mail" variant="standard" />
      <br/>
      <TextField id="standard-basic" label="Enter Address" variant="standard" />
      <br/>
    </Box>
     <FormControl>
      <FormLabel id="demo-radio-buttons-group-label">Gender</FormLabel>
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue="female"
        name="radio-buttons-group"
      >
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
      </RadioGroup>
    </FormControl>
     <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </Box>
     <Checkbox
      checked={checked} 
      onChange={handleChange}
      inputProps={{ 'aria-label': 'controlled' }}
    />i agree
    <br/>
    <Button variant="contained">Contained</Button>


  
       </div> 
    )
}
export default MUI;
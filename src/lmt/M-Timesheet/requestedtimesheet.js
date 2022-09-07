import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';
import ColorBox from '../Timesheet/ColorBox';
import Requestedhistory from './requestedhistory'


export default function Requestedtimesheet() {
  const [age, setAge] = React.useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  return (
    <Box sx={{ minWidth: 120,}}>
      <FormControl sx={{width:"500px"}} className="req">
        <InputLabel>Requested timesheet</InputLabel>
        <Select className="req2"
        sx={{ fullWidth: true }}
        variant="outlined"
        size="small"
          value={age}
          label="Requested timesheet"
          onChange={handleChange}
        >
          <MenuItem value={10}>Requested</MenuItem>
          <MenuItem value={20}>Not requested</MenuItem>
          {/* <MenuItem value={30}>Thirty</MenuItem> */}
        </Select>
      </FormControl>
      <div style={{marginTop:"40px"}}>
      <ColorBox/>
      </div>
      <Requestedhistory/>
    </Box>
    
    
  );

 
}




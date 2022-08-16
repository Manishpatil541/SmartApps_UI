import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { Select,TextField } from '@mui/material';
import Button from "@mui/material/Button";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
    Container,
    TableContainer,
    TableHead,
    FormControl,
  } from "@mui/material";
  import { InputLabel } from "@mui/material";
  import Chip from "@mui/material/Chip";

// xs, extra-small: 0px
// sm, small: 600px
// md, medium: 900px
// lg, large: 1200px
// xl, extra-large: 1536px

// const Item = styled(Paper)(({ theme }) => ({
//   backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
//   ...theme.typography.body2,
//   padding: theme.spacing(1),
//   textAlign: 'center',
//   color: theme.palette.text.secondary,
// }));

export default function Item2() {
    const [Fromdate,setFromdate]= useState(null);
    const [Todate, setTodate]= useState(null);
    const [projectName, setProjectName] = React.useState("");
    const [value, setValue] = React.useState(0);
    const [enable, setEnable] = React.useState(false);
     
    const handleChange4 = (event, value) => {
      setValue(value);
    };
    
  
    const handleChange = (event, newValue) => {
      setValue(newValue);
    };
    const handleChange1 = (newValue) => {
      setFromdate(newValue);
    };
  
    const handleChange2 = (newValue) => {
      setTodate(newValue);
    };
  return (
    <Box sx={{ flexGrow: 1,top:"50px",position:"relative" }}>
      <Grid container spacing={2}>
        <Grid    item xs={12} sm={8}   lg={2} xl={2} >
        <TextField id="outlined-basic" label="Fristname" 
                    variant="outlined"/> 
        </Grid>
        <Grid item xs={12} sm={8} xl={0.1} lg={0.2}>
            <h6 style={{position:"relative",top:"15px",right:"15px"}}>or</h6>
        </Grid>
        <Grid item xs={12} sm={8} xl={2} lg={2}>
        <TextField  id="outlined-basic" label="Employee Id"
               variant="outlined" />
        </Grid>
       
        
        <Grid item xs={12} sm={8} xl={2} lg={2}  >
        <FormControl sx={{ minWidth: 220  }}>
            <InputLabel size="small">   Select Leave Type </InputLabel>
             

            <Select
               
              value={projectName}
              
              label="Project Name"
              size="small"
              onChange={e => setProjectName(e.target.value)}>
           
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={8} xl={0.8} lg={1}>
        <Button  
                    //  onClick={()=>setEnable(!enable)}  
                      style={{
                        color:"white",
                        position:"relative",
                       backgroundColor:"#20ad96",
                       top:"6px"
                    }}>Submit</Button>
        </Grid>
        
      </Grid>
    </Box>
  );
}


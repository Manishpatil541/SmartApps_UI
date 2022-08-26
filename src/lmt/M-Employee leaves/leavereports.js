import React from 'react'
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { Container, TableContainer, TableHead, FormControl } from "@mui/material";
import { InputLabel } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import MenuItem from "@mui/material/MenuItem";
import Reporthistory from './reporthistory'

export default function Leavereports() {
    const [Fromdate, setFormdate] = useState(null);
    const [Todate, setTodate] = useState(null);
    const [age, setAge] = React.useState('');

  const handleChange1 = (event) => {
      setAge(event.target.value);
  };

  const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

    // const handleChange1 = (newValue) => {
    //     setFormdate(newValue);

    //   };
    
    //   const handleChange2 = (newValue) => {
    //     setTodate(newValue);
    //   };

      const Item = styled(Paper)(({ theme }) => ({
        backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(1),
        textAlign: 'center',
        color: theme.palette.text.secondary,
    }));

    return (
        <div>
          {/* <Grid item xs={12} sm={8} xl={2} lg={2}>
           <Chip
              label="Employee Leave Reports"
              variant="outlined"
              style={{
                position:"relative",
                left:"790px",
                width: "340px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
                // backgroundColor:"#056449"
              }}
            />
            </Grid> */}
              <Box sx={{ flexGrow: 1,top:"50px",position:"relative" }}>
      <Grid container spacing={2}  className='text'>
        <Grid    item xs={12} sm={8}   lg={2} xl={2} >
        <TextField id="outlined-basic" label="Fristname/Id" 
                    variant="outlined"/> 
        </Grid>
        {/* <Grid item xs={12} sm={8} xl={0.1} lg={0.2} className="search2">
            <h6 style={{position:"relative",top:"15px",right:"9px"}}>or</h6>
        </Grid>
        <Grid item xs={12} sm={8} xl={2} lg={2}>
        <TextField  id="outlined-basic" label="Employee  "
               variant="outlined" />
        </Grid> */}
       
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"8px",position:"relative"}}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true}}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField style={{width:"220px"}} size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"8px",position:"relative"}}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField style={{width:"220px"}}  size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"5px",position:"relative"}}>
        <FormControl sx={{ minWidth: 220   }}>
            <InputLabel
              id="demo-simple-select-helper-label"
              size="small"
            >
              Select Leave Status
            </InputLabel>

            <Select
              value={age}
              label="Project Name"
              size="small"
             
               
            >
        
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>

        </Grid>
        <Grid item xs={12} sm={8} xl={2.8} lg={2} sx={{position:"relative",top:"5px"}} >
        <FormControl sx={{ minWidth: 220  }}>
            <InputLabel size="small">   Select Leave Type </InputLabel>
             

            <Select
               
              value={age}
              
              label="Project Name"
              size="small"
              >
           
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={8} xl={0.8} lg={1} className="search">
        <Button  
                    //  onClick={()=>setEnable(!enable)}  
                      style={{
                    //     width:'120px',
                        color:"white",
                        position:"relative",
                    //     left:"140px",
                       backgroundColor:"#20ad96",
                    //    height:"40px",
                       top:"6px"
                    }}>Search</Button>
        </Grid>
        <Grid item xs={12} sm={8} xl={1} lg={2}>
        <Button  
                    //  onClick={()=>setEnable(!enable)}  
                      style={{
                        width:'220px',
                        color:"white",
                        position:"relative",
                       backgroundColor:"#20ad96",
                       top:"6px"
                    }}>Generate Excel Report</Button>
        </Grid>
      </Grid>
    </Box>
            <Reporthistory/>

        </div>
    )
}


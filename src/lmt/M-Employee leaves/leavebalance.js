import React from 'react'
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import { Container, TableContainer, TableHead, FormControl } from "@mui/material";
import { InputLabel } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import MenuItem from "@mui/material/MenuItem";
import Balancehistory from './balancehistory'

export default function Leavebalance() {
  const [age, setAge] = React.useState('');

  const handleChange1 = (event) => {
      setAge(event.target.value);
  };


  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));
    return (
        <div>
            {/* <Chip
              label="Employee Leave Balance"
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
            /> */}
              <Box sx={{ flexGrow: 1,top:"50px",position:"relative" }} >
      <Grid container spacing={2} className='text'>
        <Grid    item xs={12} sm={8}   lg={2} xl={1.5} >
        <TextField id="outlined-basic" label="Fristname/Id" 
                    variant="outlined"/> 
        </Grid>
        {/* <Grid item xs={12} sm={8} xl={0.1} lg={0.2} className="search1">
            <h6 style={{position:"relative",top:"15px",right:"15px"}}>or</h6>
        </Grid>
        <Grid item xs={12} sm={8} xl={2} lg={2}>
        <TextField  id="outlined-basic" label="Employee Id"
               variant="outlined" />
        </Grid> */}
       
        
        <Grid item xs={12} sm={8} xl={1.8} lg={2} sx={{top:"6px",position:"relative"}} >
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
        <Grid item xs={12} sm={8} xl={2} lg={1} className='select'>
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
                    }}>Submit</Button>
        </Grid>
        
      </Grid>
    </Box>
            <Balancehistory/>
        </div>
    )
}

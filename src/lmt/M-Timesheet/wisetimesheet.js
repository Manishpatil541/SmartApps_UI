import React from 'react'
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { InputLabel } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import MenuItem from "@mui/material/MenuItem";
import { Container, TableContainer, TableHead, FormControl } from "@mui/material";
import Wisehistory from './wisehistory'

export default function Wisetimesheet() {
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
            <Chip
              label="Employee wise sheet"
              variant="outlined"
              style={{
                position:"relative",
                left:"530px",
                width: "340px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
                // backgroundColor:"#056449"
              }}
            />
              <Box sx={{ padding: "20px", marginTop: "10px",  borderRadius: "15px",
            boxShadow:"1px 1px 2px 1px #888888",position:"relative",width:"900px",marginLeft:"270px"}}>
                <Grid container spacing={2}>
                <Grid item xs={1.7} sx={{position:"relative",bottom:"23px",marginLeft:"50px"}}>
                      <Typography sx={{width:"220px"}}>Search Employee</Typography> 
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">First Name</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="First Name"
                            size="small"
                            onChange={handleChange1}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>
                    <h6 style={{position:"relative",left:"78px",top:"24px"}}>or</h6>
                    <Grid item xs={1.7} sx={{left:"70px",position:"relative"}}>
                      {/* <Typography>Search Employee</Typography>  */}
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Employee ID</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="Employee ID"
                            size="small"
                            onChange={handleChange1}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>

                        <Grid item xs={1.7} sx={{left:"140px",position:"relative"}}>
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select Employee</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "180px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label=" Select Employee"
                            onChange={handleChange1}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>

                    
                    
                     <div>
                        <Button style={{height:"36px",left:"230px",backgroundColor: "#20ad96",
                        color:"white",top:"15px"}}>Search</Button>
                        {/* <Button style={{left:"70px",backgroundColor: "#20ad96",
                        color:"white"}}>Generate Excel report</Button> */}
                        </div>
                        <div style={{top:"60px",position:"relative",right:"450px"}}>
                        <FormControlLabel control={<Checkbox defaultChecked />} label="Include Inactive Employees" />
                        </div>
                </Grid>

                
            </Box>
            
            <Wisehistory/>
        </div>
    )
}





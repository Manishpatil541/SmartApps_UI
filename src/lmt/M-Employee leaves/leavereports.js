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
           <Chip
              label="Employee Leave Reports"
              variant="outlined"
              style={{
                marginLeft: "40%",
                width: "340px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
                // backgroundColor:"#056449"
              }}
            />
              <Box sx={{ padding: "20px", marginTop: "10px",  borderRadius: "15px",
            boxShadow:"1px 1px 2px 1px #888888",position:"relative",width:"1300px",marginLeft:"8%"}}>
                <Grid container spacing={2}>
                <Grid item xs={1.7} sx={{position:"relative",bottom:"23px",marginLeft:"40px"}}>
                      <Typography>Search Employee</Typography> 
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
                    <h6 style={{position:"relative",left:"18px",top:"24px"}}>or</h6>
                    <Grid item xs={1.7} sx={{left:"10px",position:"relative"}}>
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

                    <Grid item xs={1.7} sx={{left:"20px",position:"relative"}}>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                // value={Fromdate}
                //  onChange={(e) => setFormdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider>
                    </Grid>

                    <Grid item xs={1.7} sx={{left:"15px",position:"relative"}}>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                // value={Fromdate}
                //  onChange={(e) => setFormdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider>
                    </Grid>

                    <Grid item xs={1.7} sx={{left:"10px",position:"relative"}}>
                        {/* <InputLabel sx={{ color: "#000000" }}       id="demo-simple-select-label"> Period On Probation</InputLabel> */}
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select Leave Status</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            sx={{ width: "190px", height: "35px" }}
                            id="demo-simple-select"
                            value={age}
                            label="Select Leave Status"
                            onChange={handleChange1}
                        >
                            <MenuItem value={10}>HR</MenuItem>
                            <MenuItem value={20}>User</MenuItem>
                            <MenuItem value={30}>Delivery Head</MenuItem>
                            <MenuItem value={30}>Admin HR</MenuItem>
                        </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={1.7} sx={{left:"30px",position:"relative"}}>
                        <FormControl size="small">
                        <InputLabel sx={{ color: "#000000", }}  
                         id="demo-simple-select-label">Select Leave Type</InputLabel>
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
                        <Button style={{height:"36px",left:"60px",backgroundColor: "#20ad96",
                        color:"white"}}>Submit</Button>
                        <Button style={{left:"70px",backgroundColor: "#20ad96",
                        color:"white"}}>Generate Excel report</Button>
                        </div>
                </Grid>

                
            </Box>
            <Reporthistory/>

        </div>
    )
}


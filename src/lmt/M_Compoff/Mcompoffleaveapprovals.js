import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Card from "@mui/material/Card";
import { useState } from "react";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { TextareaAutosize } from "@mui/material";
import Chip from "@mui/material/Chip";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import TableCell from '@mui/material/TableCell';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import { Container, Typography, TableContainer, TableHead, Button, FormControl } from "@mui/material";
import { InputLabel, MenuItem, Select, TextField } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import CompoffHistory from "../M_Compoff/compoffhistory"
 

 
export default function Mcompoffleaveapprovals() 
{
  
  const [enable, setEnable] = React.useState(false);
const [projectName, setProjectName] = React.useState("");
  const [value, setValue] = React.useState(0);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  console.log("leave approval",enable);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChange1 = (newValue) => {
    setFormdate(newValue);
  };

  const handleChange2 = (newValue) => {
    setTodate(newValue);
  };
   
  return (
    <div  > 
   
   
         <Box sx={{ flexGrow: 1 }}   >
        <Grid container spacing={2} style={{   boxShadow: "5px 10px 18px #888888", height: "180px",width:"100%" }}>
          <Grid item xs={2.8} >
           
         
              <TextField
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Search Employee"
                label="First Name"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              />

      <h6  style={{position:"fixed",left:"580px",bottom:"530px"}}>or</h6>
          </Grid>
           
          <Grid item xs={2.8}>
      
          <TextField
                sx={{ fullWidth: true }}

                variant="outlined"
                size="small"
                name="Search Employee"
                label="Employee id"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              />
        
          </Grid>
          <Grid item xs={3}>
             
          <Button  variant="outlined"  
                      onClick={()=>setEnable(!enable)}  
                    style={{
                                        
                      width:"200px",
                      backgroundColor:"#20ad96",
                      color:"white"}}>Search</Button>
           
          </Grid>
          <Grid item xs={2.8}>
     
          <Button  variant="outlined"
               style={{
              
                 width:"200px" ,
                 backgroundColor:"#20ad96",
                 color:"white"}}>DownLoad</Button> 
            
          </Grid>
          <Grid item xs={2.8}>

          
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true,minWidth:"120px" }}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField   size="small" style={{width:"210px"}}{...params} />}
                  required
                />
              </LocalizationProvider>


          </Grid>
          <Grid item xs={2.7}>
        
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="TO Date"
                  value={Todate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField   size="small" style={{width:"210px"}}{...params} />}
                  required
                />
              </LocalizationProvider>

          </Grid>
          <Grid item xs={3}>
          <FormControl sx={{ m: 1, minWidth: 200  }}  >
            <InputLabel
              id="demo-simple-select-helper-label"
             
            >
              Select Employee
            </InputLabel>

            <Select
              labelId="demo-simple-select-helper-label"
              id="demo-simple-select-helper"
              value={projectName}
              
              label="Project Name"
              size="small"
              onChange={e => setProjectName(e.target.value)}
               
            >
        
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
          </Grid>

          <Grid item xs={2.2}>
          <FormControl sx={{ m: 1, minWidth: 200  }} style={{marginTop:"20px"}}>
            <InputLabel
              id="demo-simple-select-helper-label"
             
            >
             Swipe Status
            </InputLabel>

            <Select
              labelId="demo-simple-select-helper-label"
              id="demo-simple-select-helper"
              value={projectName}
              
              label="Project Name"
              size="small"
              onChange={e => setProjectName(e.target.value)}
               
            >
        
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
          </Grid>
          <Grid item xs={12} style={{position:"relative",top:"40px",right:"40px"}}>
          {enable === true ?
          <div>


            <CompoffHistory />

          </div> : ''}
        </Grid>
        </Grid>
      </Box>
        </div>
  );
}



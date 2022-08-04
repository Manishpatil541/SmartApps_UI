import React from 'react'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import { useState } from 'react';
import Button from "@mui/material/Button";
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import Chip from '@mui/material/Chip';
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import MforgotSwipe from  './Swipehistory'
import Grid from '@mui/material/Grid';


export default function MForgotSwipe()
{
     
    return(
        <div  className="center"  >
          <Chip
              label="Forgot Swipe"
              variant="outlined"
              style={{
                marginLeft: "40%",
                width: "340px",
                marginBottom: "100px ",
                fontSize: "20px",
                fontWeight: "600",
              }}
            />
            
     <Grid container  direction="row"  alignItems="center" justify="center"  spacing={1}  > 
    <div  style={ {boxshadow: "5px 10px 18px #888888"}}>

 
     
     <Login /> 
     </div>
  
 </Grid>
      
       
        </div>
    )
}
const Login = ()=>
{
  const [Fromdate,setFromdate]= useState(null);
    const [Todate, setTodate]= useState(null);
    const [projectName, setProjectName] = React.useState("");
    const [value, setValue] = React.useState(0);
    const [enable, setEnable] = React.useState(false);
    console.log("asdfdf",enable);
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
    
  return(
    <div> 
<Grid container  direction="row"  alignItems="center" justify="center" >
<FormControl  sx={{ m: 1, minWidth: 180   }} >
            <InputLabel
              size="small"
            >
              Select Type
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
          <FormControl sx={{ m: 1, minWidth: 180   }}>
            <InputLabel
              size="small"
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
          <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DesktopDatePicker
             
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                 
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField   size="small"   style={{width:"180px",marginLeft:"10px"}}{...params} />}
                  required
                />
              </LocalizationProvider>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DesktopDatePicker
             
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}
                 
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField   size="small"   style={{width:"180px",marginLeft:"10px"}}{...params} />}
                  required
                />
              </LocalizationProvider>
              <FormControl sx={{ m: 1, minWidth: 180}} style={{width:"180px",position:"relative",left:"790px",bottom:"56px"}}>
            <InputLabel
              id="demo-simple-select-helper-label"
              size="small"
            >
              Select Employee
            </InputLabel>

            <Select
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
          <FormControl sx={{ m: 1, minWidth: 200  }}  style={{width:"180px",position:"relative",left:"790px",bottom:"56px"}}>
            <InputLabel>   Swipe Status </InputLabel>
             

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
          <Button  
                     onClick={()=>setEnable(!enable)}  
                      style={{
                        width:'120px',
                        color:"white",
                        position:"relative",
                        bottom:" 20px ",
                        left:"20px",
                       backgroundColor:"#20ad96",
                      
                    }}>Submit</Button>
           
                <Button  style={{
                  width:'220px',
                  color:"white",
                  position:"relative",
                  bottom:" 20px ",
                  left:"40px",
                  backgroundColor:"#20ad96"}}>
                  Generate Excel Report</Button>
                  {enable===true?
      <div>

      
     <MforgotSwipe />
     
    </div>:'' }
    </div>
 
  
  )
}
 
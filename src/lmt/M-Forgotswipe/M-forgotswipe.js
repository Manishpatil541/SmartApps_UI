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
      <Box sx={{
         alignContent:"center", 
          borderRadius: "15px" ,
          border:"1px solid black",
          width:"1400px",
          position:"relative",
          left:"380px",
          bottom:"60px",
          height:"140px"
          }}>
                {/* <Grid container spacing={1}>
                    <Grid item xs={1.7} style={{position:"relative",left:"40px"}}>
                    <FormControl sx={{ m: 1, minWidth: 180   }}>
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
           
  
                    </Grid>
                       <Grid item xs={1.7} style={{position:"relative",left:"60px"}}>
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
                    </Grid>

                    <Grid item xs={1.7}  style={{position:"relative",left:"80px ",top:"12px "}}>
                    
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField   size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
                    </Grid>

                    <Grid item xs={1.7}  style={{position:"relative",left:"100px ",top:"12px  "}}>
                  
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="TO Date"
                  value={Todate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField   size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
                    </Grid>
                    <Grid item xs={1.7}  style={{position:"relative",left:" 120px ",top:"  "}}>
                    <FormControl sx={{ m: 1, minWidth: 180   }}>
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
                    </Grid>

                    <Grid item xs={1.7} style={{position:"relative",left:" 140px ",bottom:"12px  "}}>
                    <FormControl sx={{ m: 1, minWidth: 200  }} style={{marginTop:"20px"}}>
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
                 
                     </Grid>
                     <Button  
                     onClick={()=>setEnable(!enable)}  
                      style={{
                        width:'120px',
                        color:"white",
                        position:"relative",
                        left:"60px",
                  
                       backgroundColor:"#20ad96",
                      
                    }}>Submit</Button>
           
                <Button  style={{
                  width:'220px',
                  color:"white",
                  position:"relative",
                  left:"200px",
                  backgroundColor:"#20ad96"}}>
                  Generate Excel Report</Button>
                  {enable===true?
      <div>

      
     <MforgotSwipe />
     
    </div>:'' } */} 

 
                 <Grid lg={16} container spacing={1}  >
        <Grid item lg={3} sm={6} xs={12}  style={{position:"relative",left:"40px",top:"20px"}}>
          
        <FormControl sx={{   minWidth: 180   }}>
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
           </Grid>
          <Grid  item lg={3} sm={6} xs={12}  style={{position:"relative",right:"100px",top:"20px"}}>
          <FormControl sx={{ minWidth: 180   }}>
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
            </Grid>
         <Grid  item lg={3} sm={4} xs={12} style={{position:"relative",right:"250px",top:"20px"}}>
         <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField   size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
         </Grid>
         <Grid  item lg={3} sm={6} xs={12} style={{position:"relative",right:"330px",top:"20px"}}> 
         <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="TO Date"
                  value={Todate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField   size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
           </Grid>
           <Grid  item lg={3} sm={6} xs={12}style={{position:"relative",left:" 1000px",bottom:"40px"}}> 
           <FormControl sx={{ m: 1, minWidth: 180   }}>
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
           </Grid>   
           <Grid  item lg={3} sm={6} xs={12} style={{position:"relative",right:"320px ",top:"40px"}}> 
           <FormControl sx={{ minWidth: 200  }} >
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
          <Grid  item lg={3} sm={6} xs={12}>
          <Button  
                     onClick={()=>setEnable(!enable)}  
                      style={{
                        width:'120px',
                        color:"white",
                        position:"relative",
                        right:"400px",
                        top:"40px",
                  
                       backgroundColor:"#20ad96",
                      
                    }}>Submit</Button>
                    </Grid>
                    <Grid  item lg={3} sm={6} xs={12}>
                    <Button  style={{
                  width:'220px',
                  color:"white",
                  position:"relative",
                  right:"600px",
                  top:"40px",
                  backgroundColor:"#20ad96"}}>
                  Generate Excel Report</Button>
                  </Grid>

      </Grid>   
     </Box>
      {enable===true?
      <div>

      
     <MforgotSwipe />
     
    </div>:'' }
       
        </div>
    )
}
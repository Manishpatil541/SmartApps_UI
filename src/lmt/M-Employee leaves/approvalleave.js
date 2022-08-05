import * as React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import {
    Container,
    TableContainer,
    TableHead,
    FormControl,
  } from "@mui/material";
  import { InputLabel } from "@mui/material";
  import Approvalhistory from "./approvalhistory";
  

export default function Approvalleave() {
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

 return(
    <div>
        <Chip 
          label="Employee Leave Approvals"
          variant="outlined"
          style={{
            position:"relative",
            left:"490px",
            width: "340px",
            marginBottom: "10px",
            fontSize: "20px",
            fontWeight: "600",
            // backgroundColor:"#056449"
          }}
        /> 
     

     
        <Box sx={{
         alignContent:"center", 
          borderRadius: "15px" ,
          boxShadow:"2px 2px 2px 2px #888888",
          width:"1000px",
          position:"relative",
          left:"200px",
          bottom:"60px",
          height:"140px",
          top:"20px"
          }}>
                <Grid container spacing={1}>
                    <Grid item xs={1.7} style={{position:"relative",left:"90px",}}>
                    <TextField id="outlined-basic" label="Fristname" 
                    variant="outlined"/> 
                      
                    </Grid>
                       <Grid item xs={1.7} style={{position:"relative",left:"60px"}}>
                       <label  style={{position:"relative",left:"23px", top:"18px"}}>(OR)</label>

              <TextField style={{bottom:"25px",left:"60px"}} id="outlined-basic" label="Employee Id"
               variant="outlined" />
         
                    </Grid>

                    <Button  
                    //  onClick={()=>setEnable(!enable)}  
                      style={{
                        width:'120px',
                        color:"white",
                        position:"relative",
                        left:"140px",
                       backgroundColor:"#20ad96",
                       height:"40px",
                       top:"15px"
                    }}>Search</Button>

                    <Grid item xs={1.7} style={{position:"relative",right:"318px", top:"70px"}}>
                    
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true}}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField  size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
                    </Grid>

                    <Grid item xs={1.7}  style={{position:"relative",right:"300px",top:"70px"}}>
                  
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
                    <Grid item xs={1.7}  style={{position:"relative",right:"290px",top:"60px"}}>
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

                    <Grid item xs={1.7} style={{position:"relative",right:"230px",bottom:"12px",top:"47px"}}>
                    <FormControl sx={{ m: 1, minWidth: 200  }} style={{marginTop:"20px"}}>
            <InputLabel size="small">   Swipe Status </InputLabel>
             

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
                    
           
                {/* <Button  style={{
                  width:'220px',
                  color:"white",
                  position:"relative",
                  left:"200px",
                  backgroundColor:"#20ad96"}}>
                  Generate Excel Report</Button> */}
                                      
            </Box>
            <div>
            <Approvalhistory/>
            </div>
        </div>
      
        );
        }
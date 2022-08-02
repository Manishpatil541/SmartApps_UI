 import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
 
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import Mcompoffleaveapprovals from "./Mcompoffleaveapprovals"
 import Chip from "@mui/material/Chip";
import Grid from '@mui/material/Grid';
import CompoffHistory from "../M_Compoff/compoffhistory"

import { Container, Typography, TableContainer, TableHead, Button, FormControl,InputLabel } from "@mui/material";
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function Mcompoff() 
{
  const [enable, setEnable] = React.useState(false);
  const [projectName, setProjectName] = React.useState("");
  const [value, setValue] = React.useState(0);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);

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
    <div style={{position:"relative"  ,bottom:"800px"}}> 
    <Box sx={{ width: '80%' ,marginLeft:"300px",position:"relative",bottom:"60px"}}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider'}}>
        <Tabs sx={{marginLeft:"30%"}} value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Employee Compoff Approvals" {...a11yProps(0)} />
          <Tab label="Employee Compoff Leave Approvals" {...a11yProps(1)} />
         
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
         
              
     
      <Box sx={{ padding: "10px", alignContent:"center",  marginTop: "10px", borderRadius: "15px" ,boxShadow:"2px 2px 2px  2px #888888",width:"1000px",marginLeft:"100px"}}>
                <Grid container spacing={1}>
                    <Grid item xs={1.7} style={{position:"relative",left:"40px"}}>
                    <Typography>Search Employee</Typography>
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
               </Grid>
                    <h6 style={{textAlign:"center",position:"relative",top:" 40px",left:"50px"}}>or</h6>
                    <Grid item xs={1.7}>
                    <TextField
                sx={{ fullWidth: true }}
                style={{position:"relative",left:" ",top:" 26px",left:"60px"}}
                variant="outlined"
                size="small"
                name="Search Employee"
                label="Employee id"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              />
                    </Grid>

                    <Grid item xs={1.7}        style={{position:"relative",left:"60px",top:"10px"}}>
                    <Button  
                     onClick={()=>setEnable(!enable)}  
                     style={{
                       position:"relative",
                       top:"20px",
                       width:"200px",
                       left:"40px",
                       backgroundColor:"#20ad96",
                       color:"white"}}>Search</Button>
             <Button  variant="outlined"  
             style={{
               position:"relative",
               left:"280px",
               bottom:"18px",
               width:"200px",
               backgroundColor:"#20ad96",
               color:"white" }}>DownLoad</Button> 
        
                    </Grid>

                    <Grid item xs={1.7} style={{position:"relative",right:" 400px",top:" 80px"}}>
                    <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField   size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
                    </Grid>
                    <Grid item xs={1.7}  style={{position:"relative",right:" 360px",top:" 80px"}}>
                    <Typography>To Date</Typography>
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

                    <Grid item xs={1.7} style={{position:"relative",right:" 330px",top:" 80px"}}>
                    <FormControl sx={{ m: 1, minWidth: 200  }} style={{marginTop:"20px"}}>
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
                    <Grid item xs={1.7} style={{position:"relative",left:" 630px " }}>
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
                </Grid>

                <Grid container spacing={1} sx={{ marginTop: "15px" }} >
                </Grid>
            </Box>      
              
                
 

             
            
      </TabPanel>
      <TabPanel value={value} index={1}>
      
        <Mcompoffleaveapprovals/>
      </TabPanel>
      {enable===true?
      <div>

      
     <CompoffHistory />
     <Button  variant="outlined"  style={{borderColor:"green",position:"relative",left:"320px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",left:"360px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",left:"400px"}}   >Reject Selected</Button>
 
    </div>:'' }
      
    </Box>
    </div>
  );
}



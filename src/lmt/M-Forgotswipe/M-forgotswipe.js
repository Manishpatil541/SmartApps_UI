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




export default function MForgotSwipe()
{
    const [Fromdate,setFromdate]= useState(null);
    const [Todate, setTodate]= useState(null);
    const [projectName, setProjectName] = React.useState("");
    const [value, setValue] = React.useState(0);
  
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
        <div style={{position:"absolute",bottom:"100px",left:"500px"}} className="example2">
           <Card
            style={{ maxWidth: 700, padding: "10px 5px", margin: "60px auto" }}
          >
            <Box
              component="form"
              sx={{
                "& > :not(style)": {
                  m: 0,
                  width: "96%",
                  marginLeft: "1ch",
                  marginTop: "1ch",
                },
              }}
            >
              <Chip label="Forgot Swipe"  style={{width:"160px",marginLeft:"260px",fontSize:"20px"}}/>
                
             
            <FormControl sx={{ m: 1, minWidth: 100 }}>
            <InputLabel
              id="demo-simple-select-helper-label"
             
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
          <FormControl sx={{ m: 1, minWidth: 100 }}>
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
             
              <Typography>From date</Typography>
              
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
               
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label=" From date "
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>    
           
              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
              
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                value={Todate}
                onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange2}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider>
              <FormControl sx={{ m: 1, minWidth: 100 }}>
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
          <Button    style={{width:'180px'  ,color:"white",marginLeft:"100px",backgroundColor:"#20ad96"}}  >Submit</Button>
           
          <Button  style={{width:'240px'  ,color:"white",marginLeft:"100px",backgroundColor:"#20ad96"}}  >Generate Excel Report</Button>
               </Box>
          </Card>
        </div>
    )
}
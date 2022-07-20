import React from 'react';
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { Select, TextField } from "@mui/material";
import { useState } from 'react';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import Button from "@mui/material/Button";
export default function Mcompoffleavereport()

{
    const [Fromdate,setFromdate]= useState(null);
    const [Todate, setTodate]= useState(null);
    const [projectName, setProjectName] = React.useState("");
    const [value, setValue] = React.useState(0);
    const theme = useTheme();
    
  
    const handleChange4 = (event, value) => {
      setValue(value);
    };
    
  
  
    const handleChange1 = (newValue) => {
      setFromdate(newValue);
    };
  
    const handleChange2 = (newValue) => {
      setTodate(newValue);
    };
 

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeIndex = (index) => {
    setValue(index);
  };
    return(

        <div style={{border:"1px soild black"}}>
            <Card
            style={{ maxWidth: 1000, padding: "10px 5px", margin: "60px auto"   }}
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
                 <Typography
                style={{
                  padding: 10,
                  backgroundColor: "#e0e0e0",
                  textAlign: "center",
                  color: "black",
                }}
                gutterBottom
                variant="h5"
              >
              Employee Compoff Leave Report
              </Typography>
            <FormControl sx={{ m: 1, minWidth: 100 }} style={{marginTop:"20px"}}>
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
              <Typography>To date</Typography>
              
              <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
               
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label=" To date "
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => <TextField {...params} />}
                required
              />
              </LocalizationProvider> 
              <FormControl sx={{ m: 1, minWidth: 100 }} style={{marginTop:"20px"}}>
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
          <Button    style={{width:'100px'  ,color:"white",marginLeft:"340px ",top:" 6px",backgroundColor:"#20ad96"}}  >Search</Button>
           
           <Button    style={{width:'100px'  ,color:"white",marginLeft:"20px ",top:" 6px",backgroundColor:"#20ad96"}}   >Download</Button>  
            </Box>
            </Card>
        </div>
    );
}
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

export default function Mcompoffleaveapprovals() 
{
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
    <div  > 
    {/* <Box sx={{ width: '100%' }}>
      
        <Card  style={{ maxWidth: 500, padding: "10px 5px", margin: "20px auto",boxShadow:"5px 10px 18px #888888"
       }}>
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
              <Chip
              label="Employee Compoff Leave Approvals"
              variant="outlined"
              style={{
                marginLeft: "15%",
                width: "380px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
                // backgroundColor:"#056449"
              }}
            />
               
                <div>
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
  <h6 style={{textAlign:"center",position:"relative",bottom:"20px"}}>or</h6>
  <TextField
                sx={{ fullWidth: true }}
                style={{position:"relative",left:"260px",bottom:"68px"}}
                variant="outlined"
                size="small"
                name="Search Employee"
                label="Employee id"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              />

             <Button  variant="outlined" style={{position:"relative",right:"140px"}}>Search</Button>
             <Button  variant="outlined"  style={{position:"relative",bottom:" "}}>DownLoad</Button>
              </div>
              
               
                

              {/* <Button variant="outlined">search</Button>  */}

              {/* <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  name="Form Date"
                  label="Form Date"
                  type="date"
                  value={Fromdate}
                  //  onChange={(e) => setFormdate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField  size="small" {...params} />}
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
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField   size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
              
              <Typography>Select Leave Status</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Leave Status"
                label="Select Leave Status"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              >
              </Select>

              <Typography>Select Employee</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Employee"
                label="Select Employee"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              >
              </Select>
            </Box>
            </Card>
  
      <TabPanel value={value} index={1}>
        <Mcompoffleavereport/>
      </TabPanel>
      
    </Box> */}
    <Box sx={{ padding: "10px", alignContent:"center",  marginTop: "10px", borderRadius: "15px" ,boxShadow:"2px 6px 10px #888888",width:"1000px",marginLeft:"100px"}}>
                <Grid container spacing={1}>
                    <Grid item xs={1.7}>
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
                    <h6 style={{textAlign:"center",position:"relative",top:" 40px",left:"20px"}}>or</h6>
                    <Grid item xs={1.7}>
                    <TextField
                sx={{ fullWidth: true }}
                style={{position:"relative",left:" ",top:" 26px",left:"20px"}}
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
                    <Button  variant="outlined" style={{position:"relative",top:" 20px"}}>Search</Button>
             <Button  variant="outlined"  style={{position:"relative",left:"140px",bottom:"18px"}}>DownLoad</Button> 
        
                    </Grid>

                    <Grid item xs={1.7} style={{position:"relative",right:" 440px",top:" 80px"}}>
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
                    <Grid item xs={1.7}  style={{position:"relative",right:" 400px",top:" 80px"}}>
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

                    <Grid item xs={1.7} style={{position:"relative",right:" 370px",top:" 80px"}}>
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
                    <Grid item xs={1.7} style={{position:"relative",left:" 580px " }}>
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
        </div>
  );
}



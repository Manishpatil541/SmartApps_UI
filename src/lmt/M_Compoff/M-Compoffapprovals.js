 import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import Mcompoffleaveapprovals from "./Mcompoffleaveapprovals"
import CompoffHistory from "./compoffhistory"
 
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";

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
        <Card  style={{ maxWidth: 500, padding: "10px 5px", margin: "60px auto",boxShadow:"5px 10px 18px #888888"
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
              label="Employee Compoff Approvals"
              variant="outlined"
              style={{
                marginLeft: "15%",
                width: "340px",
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

             <Button  variant="outlined" sx={{marginLeft:"50px"}}>Search</Button>
             <Button  variant="outlined" sx={{marginLeft:"360px"}} style={{position:"relative",bottom:"40px"}}>DownLoad</Button>
              </div>
              
                <h6 style={{textAlign:"center",position:"relative",bottom:"20px"}}>or</h6>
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

              {/* <Button variant="outlined">search</Button>  */}

              <Typography>From Date</Typography>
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
                  renderInput={(params) => <TextField  size="small"{...params} />}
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
                  renderInput={(params) => <TextField  size="small" {...params} />}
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
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Mcompoffleaveapprovals/>
      </TabPanel>
     <CompoffHistory />
     <Button  variant="outlined"  style={{borderColor:"green",position:"relative",left:"320px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",left:"360px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",left:"400px"}}   >Reject Selected</Button>
      
    </Box>
    </div>
  );
}



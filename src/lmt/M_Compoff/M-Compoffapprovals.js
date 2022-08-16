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


import { Container, Typography, TableContainer, TableHead, Button, FormControl, InputLabel } from "@mui/material";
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


export default function Mcompoff() {
  const [enable, setEnable] = React.useState(false);
  console.log("compoff approval", enable);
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
  function make() {
    setEnable(false)
    console.log("called", enable);
  }

  return (
    <div>


      <Box>
        

        <Box sx={{ borderBottom: 1, borderColor: 'divider'}}    className="mcompofftab"  style={{position:"relative",bottom:"40px"}}>


          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example"  style={{position:"relative",left:"340px"}}   >
            <Tab label=" Compoff Approvals" {...a11yProps(0)}  className="mcompofftab1"  />
            <Tab onClick={() => make()} label=" Compoff Leave Approvals" {...a11yProps(1)}   className="mcompofftab1" />

          </Tabs>

        </Box>

        <TabPanel value={value} index={0} style={{position: "relative",  right: "40px" }}>

          <Grid className=" " container spacing={2}      >

            <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
               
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
            <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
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
                  renderInput={(params) => <TextField size="small" style = {{ width: "180px",top:" " }} {...params} />}
                  required
                />
              </LocalizationProvider>

            </Grid>
            <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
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
                  renderInput={(params) => <TextField size="small" style = {{ width: "180px",top:" " }}  {...params} />}
                  required
                />
              </LocalizationProvider>

            </Grid>
            <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
              <FormControl sx={{ m: 1, minWidth: 200 }} style={{ marginTop: "20px" }}>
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
                  <MenuItem value={"In-Time"} >In-Time</MenuItem>

                  <MenuItem value={"Out-Time"}>Out-Time</MenuItem>

                  <MenuItem value={"In-Out Time"}>In-Out Time</MenuItem>
                  <MenuItem value={"ODD"}>ODD</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
              <Button
                onClick={() => setEnable(!enable)}
                style={{
                  position: "relative",
                  top: "20px",
                  left: "40px",
                  backgroundColor: "#20ad96",
                  color: "white"
                }}>Search</Button>
            </Grid>
            <Grid item xs={12} sm={12} md={1} lg={2} xl={0} >
              < Button variant="outlined" className="mcompoffbtn"
                style={{
                  position: "relative",
                  top: "20px",
                  right: "60px",
                  backgroundColor: "#20ad96",
                  color: "white"
                }}>DownLoad</Button>
            </Grid>
          </Grid>
        </TabPanel>



        <TabPanel value={value} index={1} style={{ backgroundColor: "# ", position: "relative", top: " ", right: "40px" }}  >

          <Mcompoffleaveapprovals />
        </TabPanel>
        {enable === true ?
          <div>


            <CompoffHistory />

          </div> : ''}

      </Box>
    </div>
  );
}



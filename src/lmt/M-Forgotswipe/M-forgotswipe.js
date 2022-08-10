import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { Select } from "@mui/material";
import { minWidth, margin } from '@mui/system';
import { useState } from 'react';
import Button from "@mui/material/Button";
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { TextField } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import MforgotSwipe from '../M-Forgotswipe/Swipehistory'

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

export default function MForgotSwipe() {
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);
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

  return (
//     xs, extra-small: 0px
// sm, small: 600px
// md, medium: 960px
// lg, large: 1280px
// xl, extra-large: 1920px
    <div>
      <Box sx={{ flexGrow: 1 }}   >
        <Grid container spacing={2} style={{ backgroundColor: "#f2f2f2", height: "120px",width:"100%" }}>
          <Grid item xs={2.4} >
           
              <FormControl sx={{ minWidth: 180 }} >
                <InputLabel
                  size="small"
                >
                  Swipe Type
            </InputLabel>

                <Select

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
          <Grid item xs={2.4}>
          
              <FormControl sx={{ minWidth: 180 }} >
                <InputLabel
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
                  <MenuItem value={"In-Time"} >In-Time</MenuItem>

                  <MenuItem value={"Out-Time"}>Out-Time</MenuItem>

                  <MenuItem value={"In-Out Time"}>In-Out Time</MenuItem>
                  <MenuItem value={"ODD"}>ODD</MenuItem>
                </Select>
              </FormControl>
         
          </Grid>
          <Grid item xs={2.2}>
      
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker

                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}

                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField size="small"  {...params} />}
                  required
                />
              </LocalizationProvider>
        
          </Grid>
          <Grid item xs={2.2}>
             
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker

                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}

                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField size="small"  {...params} />}
                  required
                />
              </LocalizationProvider>
           
          </Grid>
          <Grid item xs={2.8}>
     
              <FormControl sx={{ minWidth: 180 }} >
                <InputLabel
                  size="small"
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
          <Grid item xs={2.2}>

            <Button
              onClick={() => setEnable(!enable)}
              style={{
                width: '160px',
                color: "white",
                backgroundColor: "#20ad96",

              }}>Submit</Button>


          </Grid>
          <Grid item xs={2}>
            <Button
              style={{
                width: '220px',
                color: "white",

                backgroundColor: "#20ad96",

              }}> Generate Excel Report</Button>

          </Grid>
          <Grid item xs={12} style={{position:"relative",top:"40px",right:"40px"}}>
          {enable === true ?
          <div>


            <MforgotSwipe />

          </div> : ''}
        </Grid>
        </Grid>
      </Box>
    </div>
  );
}
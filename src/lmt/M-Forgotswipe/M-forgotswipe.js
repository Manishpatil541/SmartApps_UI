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
import MforgotSwipe from './Swipehistory'
import Grid from '@mui/material/Grid';


export default function MForgotSwipe() {
  const [projectName, setProjectName] = React.useState("");
  return (
    <div  style={{position:""}} >
      {/* <Chip
        label="Forgot Swipe"
        variant="outlined"
        style={{
          marginLeft: "50%",
          position: "relative",
          top: "70px",
          width: "340px",
          marginBottom: "100px ",
          fontSize: "20px",
          fontWeight: "600",
        }}
      /> */}
 <Grid container     >
       <Grid item xs={2 }  >
       <FormControl sx={{ m: 1, minWidth: 180 }} >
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
              <MenuItem value={"In-Time"} >In-Time</MenuItem>

              <MenuItem value={"Out-Time"}>Out-Time</MenuItem>

              <MenuItem value={"In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={"ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
         
   </Grid>
   <Grid item xs={1}>
   <FormControl sx={{ m: 1, minWidth: 180 }}>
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
              <MenuItem value={"In-Time"} >In-Time</MenuItem>

              <MenuItem value={"Out-Time"}>Out-Time</MenuItem>

              <MenuItem value={"In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={"ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
   </Grid>
   </Grid>
    </div>


  )
}

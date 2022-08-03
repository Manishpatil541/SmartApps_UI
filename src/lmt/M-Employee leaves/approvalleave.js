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

export default function Approvalleave() {
    const [age, setAge] = React.useState('');


  

 return(
              <div>
      <Chip 
          label="Employee Leave Approvals"
          variant="outlined"
          style={{
            marginLeft: "40%",
            width: "340px",
            marginBottom: "10px",
            fontSize: "20px",
            fontWeight: "600",
            // backgroundColor:"#056449"
          }}
        />
    

        <Box
          sx={{
            padding: "40px",
            marginTop: "10px",
            borderRadius: "15px",
            boxShadow: "1px 1px 2px 1px #888888",
            position: "relative",
            width: "1000px",
            marginLeft: "14%",
          }}
        >
          <Grid container spacing={2}>
            <Grid
              item
              xs={1.7}
              sx={{ position: "relative", bottom: "43px", marginLeft: "40px", }}
            >
              <Typography style={{width:"220px"}}>Search Employee</Typography>
              <FormControl size="small">
                <InputLabel
                  sx={{ color: "#000000" }}
                  id="demo-simple-select-label"
                >
                  First Name
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  sx={{ width: "180px", height: "35px" }}
                  id="demo-simple-select"
                  value={age}
                  label="First Name"
                  size="small"
                  onChange={e => setAge(e.target.value)}  
                >
                  <MenuItem value={10}>HR</MenuItem>
                  <MenuItem value={20}>User</MenuItem>
                  <MenuItem value={30}>Delivery Head</MenuItem>
                  {/* <MenuItem value={30}>Admin HR</MenuItem>  */}
                </Select>
              </FormControl>
             
            </Grid>
            <h6 style={{ position: "relative", left: "68px", top: "4px" }}>
              or
            </h6>
            <Grid item xs={1.7} sx={{ left: "60px", position: "relative",bottom:"19px" }}>
              <FormControl size="small">
                <InputLabel
                  sx={{ color: "#000000" }}
                  id="demo-simple-select-label"
                >
                  Employee ID
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  sx={{ width: "180px", height: "35px" }}
                  id="demo-simple-select"
                  value={age}
                  label="Employee ID"
                  size="small"
                  onChange={e => setAge(e.target.value)} 
                >
                  <MenuItem value={10}>HR</MenuItem>
                  <MenuItem value={20}>User</MenuItem>
                  <MenuItem value={30}>Delivery Head</MenuItem>
                  <MenuItem value={30}>Admin HR</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Button
              style={{
                height: "36px",
                left: "140px",
                backgroundColor: "#20ad96",
                color: "white",
                bottom:"3px"
              }}
            >
              Search
            </Button>
            
            <Grid item xs={1.7} sx={{right:"356px", position: "relative",top:"50px" }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true}}
                  variant="outlined"
                  size="small"
                  label="From Date"
                //   value={Fromdate}
                //    onChange={(e) => setFromdate(e.target.value)}
                //   onChange={handleChange3}
                  renderInput={(params) => (
                    <TextField size="small" sx={{width:"180px"}} {...params} />
                  )}
                  required
                />
              </LocalizationProvider>
            </Grid>

            <Grid item xs={1.7} sx={{ right:"290px", position: "relative",top:"50px" }}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                //   value={Fromdate}
                //    onChange={(e) => setTodate(e.target.value)}
                //   onChange={handleChange4}
                  renderInput={(params) => (
                    <TextField size="small" sx={{width:"180px"}} {...params} />
                  )}
                  required
                />
              </LocalizationProvider>
            </Grid>

            <Grid item xs={1.7} sx={{ right:"220px", position: "relative",top:"50px" }}>
              {/* <InputLabel sx={{ color: "#000000" }}       id="demo-simple-select-label"> Period On Probation</InputLabel> */}
              <FormControl size="small">
                <InputLabel
                  sx={{ color: "#000000" }}
                  id="demo-simple-select-label"
                >
                  Select Leave Status
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  sx={{ width: "190px", height: "35px" }}
                  id="demo-simple-select"
                  value={age}
                  label="Select Leave Status"
                  onChange={e => setAge(e.target.value)} 
                >
                  <MenuItem value={10}>HR</MenuItem>
                  <MenuItem value={20}>User</MenuItem>
                  <MenuItem value={30}>Delivery Head</MenuItem>
                  <MenuItem value={30}>Admin HR</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={1.7} sx={{ right:"130px", position: "relative",top:"50px" }}>
              <FormControl size="small">
                <InputLabel
                  sx={{ color: "#000000" }}
                  id="demo-simple-select-label"
                >
                  Select Employee
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  sx={{ width: "180px", height: "35px" }}
                  id="demo-simple-select"
                  value={age}
                  label=" Select Employee"
                  onChange={e => setAge(e.target.value)} 
                >
                  <MenuItem value={10}>HR</MenuItem>
                  <MenuItem value={20}>User</MenuItem>
                  <MenuItem value={30}>Delivery Head</MenuItem>
                  <MenuItem value={30}>Admin HR</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* <div> */}
           
           
          </Grid>
        </Box>
        </div>
      
        );
                  }
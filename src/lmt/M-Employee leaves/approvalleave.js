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
  import LeaveService from "../lmtservices";
  
  const leaveService = new LeaveService();
export default function Approvalleave() {
    const [Fromdate,setFromdate]= useState(null);
    const [Todate, setTodate]= useState(null);
    const [projectName, setProjectName] = React.useState("");
    const [value, setValue] = React.useState(0);
    const [enable, setEnable] = React.useState(false);
     
    const [options, setOptions] = useState({
      leave_status: { choices: [] },
    });

    const handleChange1 = (newValue) => {
      setFromdate(newValue);
    };
  
    const handleChange2 = (newValue) => {
      setTodate(newValue);
    };

    const getOptions = () => {
      leaveService
        .getLeaveOptions()
        .then((data) => {
          setOptions(data.options);
        })
        .catch((_) => "There was an error fetching data");
    };
 
    React.useEffect(() => {
      getOptions();
    }, []);
 return(
    <div>
       {/* <Grid item xs={12} sm={8} xl={2} lg={2}></Grid>
        <Chip className="chip"
          label="Employee Leave Approvals"
          variant="outlined"
          style={{
            position:"relative",
            left:"790px",
            width: "340px",
            marginBottom: "10px",
            fontSize: "20px",
            fontWeight: "600",
            // backgroundColor:"#056449"
          }}
        />  */}
     

     
     <Box sx={{ flexGrow: 1,top:"50px",position:"relative", }} >
      <Grid container spacing={2}  className="text">
        <Grid    item xs={12} sm={8}   lg={2} xl={2} >
        <TextField id="outlined-basic" label="Fristname/Id" 
                    variant="outlined"/> 
        </Grid>
        {/* <Grid item xs={12} sm={8} xl={0.1} lg={0.2} className="search1">
            <h6 style={{position:"relative",top:"15px",right:"5px"}}>or</h6>
        </Grid>
        <Grid item xs={12} sm={8} xl={1.7} lg={2}>
        <TextField  id="outlined-basic" label="Employee Id"
               variant="outlined" />
        </Grid> */}
       
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"8px",position:"relative"}}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true}}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => <TextField style={{width:"220px"}} size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"8px",position:"relative"}}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
                  renderInput={(params) => <TextField style={{width:"220px"}}  size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"5px",position:"relative"}}>
        <FormControl sx={{ minWidth: 220   }}>
            <InputLabel
              id="demo-simple-select-helper-label"
              size="small"
            >
              Select Leave Status
            </InputLabel>

            <Select
              value={projectName}
              label="Select Leave Status"
              size="small"
              onChange={e => setProjectName(e.target.value)}
               
            >
        
                 {options.leave_status.choices.map((name) => (
                <MenuItem key={name.value} value={name.value}>
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

        </Grid>
        <Grid item xs={12} sm={8} xl={2.2} lg={2} sx={{position:"relative",top:"5px"}} >
        <FormControl sx={{ minWidth: 220  }}>
            <InputLabel size="small">Select Employee</InputLabel>
             

            <Select
               
              value={projectName}
              
              label="Select Employee"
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
        <Grid item xs={12} sm={8} xl={0.8} lg={1} className="search" >
        <Button  
                    //  onClick={()=>setEnable(!enable)}  
                      style={{
                        color:"white",
                        position:"relative",
                       backgroundColor:"#20ad96",
                       top:"6px"
                    }}>Search</Button>
        </Grid>
      </Grid>
    </Box>
            <div>
            <Approvalhistory/>
            </div>
        </div>
      
        );
        }
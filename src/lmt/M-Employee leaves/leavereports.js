import React from 'react'
import Card from "@mui/material/Card";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { Container,  FormControl } from "@mui/material";
import { InputLabel } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import MenuItem from "@mui/material/MenuItem";
import Reporthistory from './reporthistory'
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography"
import Box from '@mui/material/Box';
import LeaveService from "../lmtservices";
import Fuse from "fuse.js";
import dayjs from "dayjs";

const leaveService = new LeaveService();
export default function Leavereports() {
    const [Fromdate, setFormdate] = useState(null);
    const [Todate, setTodate] = useState(null);
    const [age, setAge] = React.useState('');
    // const [Leavedetails, setLeaveDetails] = React.useState([]);
    const [mleavedetails, setMLeavedetails] = React.useState([]);
    const [enable, setEnable] = React.useState(false);
    const [filteredData, setfilteredData] = React.useState([]);
    const [options, setOptions] = useState({
      leave_status: { choices: [] },
    });

  // React.useEffect(() => {
  //   leaveService
  //     .getLeaveDetails("api/leave_application/leave-history/")
  //     .then((res) => setLeaveDetails(res))
  //     .catch((err) => console.error(err));
  // }, []);

  const handleChange2 = (newValue) => {
    setFormdate(newValue);

  };

  const handleChange3 = (newValue) => {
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

  function getList() {
    leaveService
      .getmanagerleaves("api/leave_application/leave-apply/")
      .then((res) => setMLeavedetails(res))
      .catch((err) => console.error(err));

  }


  React.useEffect(() => {
    getList();

  }, []);

  const handleFilterDate = () => {
    let _filteredData = mleavedetails;
    if (Fromdate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.from_date).isAfter(dayjs(Fromdate))
      );
    }
    if (Todate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.from_date).isBefore(dayjs(Todate) + 1)
      );
    }
    setfilteredData(_filteredData);
  };
  React.useEffect(() => {
    handleFilterDate();
  }, [Fromdate, Todate]);
  const fuse = new Fuse(filteredData,   {
    keys: ["id"],
  });

      const Item = styled(Paper)(({ theme }) => ({
        backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(1),
        textAlign: 'center',
        color: theme.palette.text.secondary,
    }));

    return (
        <div>
              <Box sx={{ flexGrow: 1,top:"50px",position:"relative" }}>
      <Grid container spacing={2}  className='text'>
        <Grid    item xs={12} sm={8}   lg={2} xl={2} >
        <TextField id="outlined-basic" label="Fristname/Id" 
                    variant="outlined"/> 
        </Grid>
       
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"8px",position:"relative"}}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true}}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange2}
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
                  onChange={handleChange3}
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
              value={age}
              label="Select Leave Status"
              size="small"
              onChange={(e) => setAge(e.target.value)} 
            >
        
        {options.leave_status.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
          </FormControl>

        </Grid>
        <Grid item xs={12} sm={8} xl={2.8} lg={2} sx={{position:"relative",top:"5px"}} >
        <FormControl sx={{ minWidth: 220  }}>
            <InputLabel size="small">   Select Leave Type </InputLabel>
             

            <Select
               
              // value={age}
              
              label="Select Leave Type"
              size="small"
              >
           
              <MenuItem value=""></MenuItem>
              <MenuItem  value={ "In-Time"} >In-Time</MenuItem>
               
              <MenuItem value={ "Out-Time"}>Out-Time</MenuItem>
               
              <MenuItem value={ "In-Out Time"}>In-Out Time</MenuItem>
              <MenuItem value={ "ODD"}>ODD</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={8} xl={0.8} lg={1} className="search">
        <Button  
                      onClick={() => setEnable(!enable)}
                      style={{
                        color:"white",
                        position:"relative",
                       backgroundColor:"#20ad96",
                       top:"6px"
                    }}>Search</Button>
        </Grid>
        <Grid item xs={12} sm={8} xl={1} lg={2}>
        <Button  
                    //  onClick={()=>setEnable(!enable)}  
                      style={{
                        width:'220px',
                        color:"white",
                        position:"relative",
                       backgroundColor:"#20ad96",
                       top:"6px"
                    }}>Generate Excel Report</Button>
        </Grid>
      </Grid>
    </Box>
    
    {enable === true ?
    <div style={{top:"80px",
       position:"relative"}} className="table2">
     <TableContainer component={Paper} className="table" >
        
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>
               
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                From Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                To Date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Leave Requested By
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Employee Id
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Leave Type
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Leave Status
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Total
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                User Comment
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Leave Ava
              </TableCell>
              
            </TableRow>
          </TableHead>
           <TableBody>
           {filteredData.map((Leavedetail) => {
             const  date = new Date(Leavedetail.from_date);
             const date1 = new Date(Leavedetail.to_date);
              var total_seconds = Math.abs(date1- date) / 1000;  
              var days_difference = Math.floor (total_seconds / (60 * 60 * 24)); 
                       return(
                        <TableRow>
                          {age===Leavedetail.leave_status  ?<> 
                            <TableCell sx={{ fontSize: "16px"  }}>{Leavedetail.from_date}</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >{Leavedetail.to_date}</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >Jnanesh</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}  >T60095</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>{Leavedetail.leave_type}</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>{Leavedetail.leave_status}</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>{days_difference+1}</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>{Leavedetail.comment}</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>Select </TableCell>
                            </>  :''}
                            </TableRow>
                       )
                            })}
                     </TableBody> 
          </Table>
          </TableContainer>
          </div> : ''}
     <Button  variant="outlined"  style={{borderColor:"green",position:"relative",top:"100px ",left:"340px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",top:" 100px",left:"360px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",top:" 100px",left:"380px"}  } >Select All</Button>
  
 
   </div>

      
    )
}


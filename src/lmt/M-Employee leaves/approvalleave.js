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
import moment from "moment";
import dayjs from "dayjs";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import {  useContext   } from "react";
import { ToastContext } from "../../providers/ToastProvider";
const leaveService = new LeaveService();
export default function Approvalleave() {
  const [query, setQuery] = React.useState("");
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [projectName, setProjectName] = React.useState("");
  const [value, setValue] = React.useState(0);
  const [enable, setEnable] = React.useState(false);
  const [mleavedetails, setMLeavedetails] = React.useState([]);
  // const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [Approved, setApproved] = React.useState("Approved");
  const [Rejeted, setRejected] = React.useState("Rejected");
  const toast = useContext(ToastContext);
  const [manager_comment, setcomment] = React.useState("");
  
  const [filteredData, setfilteredData] = React.useState([]);
  
  const [options, setOptions] = useState({
    leave_status: { choices: [] },
  });

  const handleChange1 = (newValue) => {
    setFromdate(newValue);
  };

  const handleChange2 = (newValue) => {
    setTodate(newValue);
  };

 
 
  const postManagercomment = (id) => {
    const data = {
  manager_comment: manager_comment,
  leave_status: Approved ,
};

console.log(data)
leaveService
  .patchManagerLeavecomment(id, data)
  .then((_) => {
    setcomment("");
  })
  toast.showSuccess("Approved Succssfull");
};
  const postManagercomment1 = (id) => {
    const data = {
  manager_comment: manager_comment,
  leave_status: Rejeted ,
};

console.log(data)
leaveService
  .patchManagerLeavecomment(id, data)
  .then((_) => {
    setcomment("");
  })
  toast.showError("Rejected Succssfull");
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
      .getmanagerleaves("api/leave_application/leave-history/")
      .then((res) => setMLeavedetails(res))
      .catch((err) => console.error(err));
}

  React.useEffect(() => {
    getList();

  }, []);

  return (
    <div>
      <Box sx={{ flexGrow: 1, top: "50px", position: "relative" }}>
        <Grid container spacing={2} className="text">
          <Grid item xs={12} sm={8} lg={2} xl={2}>
            <TextField
              id="outlined-basic"
              label="Fristname/Id"
              variant="outlined"
               
            />
          </Grid>
           

          <Grid
            item
            xs={12}
            sm={8}
            xl={2.2}
            lg={2.5}
            style={{ top: "8px", position: "relative" }}
          >
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                value={Fromdate}
                // onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange1}
                renderInput={(params) => (
                  <TextField
                    style={{ width: "220px" }}
                    size="small"
                    {...params}
                  />
                )}
                required
              />
            </LocalizationProvider>
          </Grid>
          <Grid
            item
            xs={12}
            sm={8}
            xl={2.2}
            lg={2.5}
            style={{ top: "8px", position: "relative" }}
          >
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                value={Todate}
                // onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange2}
                renderInput={(params) => (
                  <TextField
                    style={{ width: "220px" }}
                    size="small"
                    {...params}
                  />
                )}
                required
              />
            </LocalizationProvider>
          </Grid>
          <Grid
            item
            xs={12}
            sm={8}
            xl={2.2}
            lg={2.5}
            style={{ top: "5px", position: "relative" }}
          >
            <FormControl sx={{ minWidth: 220 }}>
              <InputLabel id="demo-simple-select-helper-label" size="small">
                Select Leave Status
              </InputLabel>

              <Select
                value={projectName}
                label="Select Leave Status"
                size="small"
                onChange={(e) => setProjectName(e.target.value)}
              >
                {options.leave_status.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid
            item
            xs={12}
            sm={8}
            xl={2.2}
            lg={2}
            sx={{ position: "relative", top: "5px" }}
          >
            <FormControl sx={{ minWidth: 220 }}>
              <InputLabel size="small">Select Employee</InputLabel>

              <Select
                // value={projectName}
                label="Select Employee"
                size="small"
                // onChange={(e) => setProjectName(e.target.value)}
              >
                </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={8} xl={0.8} lg={1} className="search">
            <Button
                  onClick={() => setEnable(!enable)}
              style={{
                color: "white",
                position: "relative",
                backgroundColor: "#20ad96",
                top: "6px",
              }}
            >
              Search
            </Button>
          </Grid>
        </Grid>
      </Box>

      {enable === true ?
      
      <div  style={{top:"80px",
       position:"relative"}} className="table2">
 
      {/* <Box className="table1">      */}
     <TableContainer component={Paper}  className="table" >
        
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>
            <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
             ID
             </TableCell>
                <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
             Select
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px", }}
              >
                From Date
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
              >
                To Date
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
              >
               Leave Requested By
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" ,}}
              >
                Employee ID
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
              >
               Leave Type
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
               Leave Status
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px", }}
              >
                Total
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
              >
                user Comment
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
              >
                Leave Avail
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px", }}
              >
                Manager Comment
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
           <TableBody>
           {mleavedetails.map((Leavedetail) => {
             const  date = new Date(Leavedetail.from_date);
             const date1 = new Date(Leavedetail.to_date);
              var total_seconds = Math.abs(date1- date) / 1000;  
              var days_difference = Math.floor (total_seconds / (60 * 60 * 24));  
              
              console.log(projectName)
              console.log(Leavedetail.leave_status)
              console.log(Leavedetail.id)
                       return(
                        <TableRow>
                          {projectName===Leavedetail.leave_status  ?<> 
                    
                            <TableCell align="center" sx={{ fontSize: "16px"  }}>{Leavedetail.id}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }} >1</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }} >{Leavedetail.from_date}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }} >{Leavedetail.to_date}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }}  >{Leavedetail.employee_name}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }}>{Leavedetail.id}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }}>{Leavedetail.leave_type}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }}>{Leavedetail.leave_status}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }}>{days_difference+1}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }}>{Leavedetail.comment}</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }}>3</TableCell>
                            <TableCell align="center" sx={{ fontSize: "16px" }}><TextField label="comment"  onChange={(e) => setcomment(e.target.value)}/></TableCell>
                           <TableCell>
                            <div>
                              <button onClick={() => postManagercomment(Leavedetail.id)} style={{ width: "80px",position:"relative",left:"40px" }} value={Approved}>Approve</button>
                              <button onClick={() => postManagercomment1(Leavedetail.id)} style={{ position: "relative", top: 10, width: "80px",left:"40px"  }}value={Rejeted}>Reject</button>
                          
                                 </div>
                          </TableCell>
                          </>  :''}
                            </TableRow>
                            )
                               })}
                     </TableBody> 
          </Table>
          </TableContainer>
          </div> : ''}
 
     <Button  variant="outlined"  style={{borderColor:"green",position:"relative",top:"90px ",left:"340px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",top:" 90px",left:"360px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",top:" 90px",left:"380px"}} >Select All</Button>
  
      </div>
  );
}

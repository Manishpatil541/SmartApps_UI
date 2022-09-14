import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Card, Typography } from "@mui/material";
import LeaveService from "../lmtservices";
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Approvalhistory from '../M-Employee leaves/approvalhistory'

const leaveService = new LeaveService();
var result;
export default function LeaveAvailability(props) {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [Leavedetails1, setLeaveDetails1] = React.useState([]);
  var days_difference ;
  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));  
  }, []);
 
 
  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails1(res))
      .catch((err) => console.error(err));
  }, []);
 
  {Leavedetails1.map((Leavedetail1) => {
    const  date = new Date(Leavedetail1.from_date);
    const date1 = new Date(Leavedetail1.to_date);
     var total_seconds = Math.abs(date1- date) / 1000;  
       days_difference = Math.floor (total_seconds / (60 * 60 * 24));
     
      

      
       
      
      })}
       

       
 
  return (
    <div  style={{}}  className="table2">
      {/* <Card sx={{boxShadow:"5px 10px 18px #888888",marginRight:"300px"}}> */}
 
       <Chip label=" Leave Availability" variant="outlined"  style={{width:"240px",marginLeft: "40%",
        marginBottom:"10px",fontSize:"20px",fontWeight:"600" }} className="chip"/>
      <TableContainer component={Paper} >
        
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1", fontWeight: "600" }}>
              <TableCell align="center" sx={{ fontWeight: "600"}}>
                Leave Type
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600"}}
              >
                 Leave Duration
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600"}}
              >
                Total Leaves
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600" }}
              >
                Availed Leaves
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600" }}
              >
                Available Leaves
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600"}}
              >
                Requested Leaves
              </TableCell>
              {/* <TableCell align="right">Requested Leaves</TableCell> */}
            </TableRow>
          </TableHead>

          <TableBody>
           
            {Leavedetails.map((Leavedetail) => {
 
                  
              
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="center">{Leavedetail.leave_type}</TableCell>
                  <TableCell align="center">{Leavedetail.financial_year}</TableCell>
                  <TableCell align="center" >{ }</TableCell>
                  <TableCell align="center" >{ }</TableCell>
                 
                  <TableCell align="center">
                  { Leavedetail.available_leaves}
                  </TableCell>
                  <TableCell align="center">
                    { }
                  </TableCell>
                </TableRow>
              );
            })}
          
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}







     
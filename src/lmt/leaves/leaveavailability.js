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
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Approvalhistory from "../M-Employee leaves/approvalhistory";

const leaveService = new LeaveService();
var requstedLeave, availedLeave,casualrequstedLeave,casualapprovedleave,optionalRequestedLeave,optionalApprovedLeave;
export default function LeaveAvailability(props) {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [Leavedetails1, setLeaveDetails1] = React.useState([]);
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

  requstedLeave = window.RequestedLeaves;
  availedLeave = window.ApprovedLeaves;

  casualrequstedLeave = window.CasualRequestedLeaves;
  casualapprovedleave= window.CasualApprovedLeaves;

  optionalRequestedLeave=window.OptionalRequestedLeaves;
  optionalApprovedLeave=window.OptionalApprovedLeaves;

  {
    Leavedetails1.map((Leavedetail1) => {
      if ( Leavedetail1.leave === "Halfday_Leave" &&Leavedetail1.leave_status === "Requested"
      &&Leavedetail1.leave_type==="Earned Leave") {
        requstedLeave = window.RequestedLeaves - 0.5;
      }

      if ( Leavedetail1.leave === "Halfday_Leave" &&Leavedetail1.leave_status === "Approved"
      &&Leavedetail1.leave_type==="Earned Leave") {
        availedLeave = window.ApprovedLeaves - 0.5;
      }
       
    });
  }

  return (
    <div className="table2">
       
      <Chip
        label=" Leave Availability"
        variant="outlined"
        style={{
          width: "240px",
          marginLeft: "40%",
          marginBottom: "10px",
          fontSize: "20px",
          fontWeight: "600",
        }}
        className="chip"
      />
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1", fontWeight: "600" }}>
              <TableCell align="center" sx={{ fontWeight: "600" }}>
                Leave Type
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: "600" }}>
                Leave Duration
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: "600" }}>
                Total Leaves
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: "600" }}>
                Availed Leaves
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: "600" }}>
                Available Leaves
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: "600" }}>
                Requested Leaves
              </TableCell>
              {/* <TableCell align="right">Requested Leaves</TableCell> */}
            </TableRow>
          </TableHead>

          <TableBody>
            {Leavedetails.map((Leavedetail) => {
             
             
              let totalleaves;
              let result; 
              if (Leavedetail.leave_type === "1") {
                totalleaves = 16;
                result =Leavedetail.available_leaves - availedLeave - requstedLeave;
            
                console.log("requstedLeave",requstedLeave)
                
                {Leavedetails1.map((Leavedetail1) => {
                   
                   
                  if(Leavedetail1.leave_status==="Rejected"&&Leavedetail1.leave_type==="Earned Leave"&&Leavedetail1.leave === "Halfday_Leave")
                  {
                    
                   result = Leavedetail.available_leaves+requstedLeave;
                   
                  }

                })};
            
              }
              if (Leavedetail.leave_type === "Casual Leave") {
                totalleaves = 5;
                result =Leavedetail.available_leaves - window.CasualApprovedLeaves - window.CasualRequestedLeaves;
                 availedLeave= window.CasualApprovedLeaves;
                 requstedLeave=window.CasualRequestedLeaves;
                 {Leavedetails1.map((Leavedetail1) => {
                    if ( Leavedetail1.leave === "Halfday_Leave" &&Leavedetail1.leave_status === "Requested"
                    &&Leavedetail1.leave_type==="Casual leave") {
                      requstedLeave = window.CasualRequestedLeaves - 0.5;
                      result =Leavedetail.available_leaves - window.CasualApprovedLeaves - requstedLeave;
               
                  }
                  if ( Leavedetail1.leave === "Halfday_Leave" &&Leavedetail1.leave_status === "Approved"
                  &&Leavedetail1.leave_type==="Casual leave") {
                    availedLeave = window.CasualApprovedLeaves - 0.5;
                    result =Leavedetail.available_leaves - window.CasualRequestedLeaves - availedLeave;
             
                }

                if(Leavedetail1.leave_status==="Rejected"&&Leavedetail1.leave_type==="Casual Leave"&&Leavedetail1.leave === "Halfday_Leave")
                 {
                  result = Leavedetail.available_leaves+window.CasualRequestedLeaves;
                 }
                 if(Leavedetail1.leave_status==="Rejected"&&Leavedetail1.leave_type==="Casual Leave"&&Leavedetail1.leave === "Fullday_Leave")
                 {
                   
                  result = Leavedetail.available_leaves+window.CasualApprovedLeaves;
                 }
                 
                 })};
              }
              if (Leavedetail.leave_type === "optional Leave") {
                totalleaves = 2;
                result =Leavedetail.available_leaves - window.OptionalApprovedLeaves - window.OptionalRequestedLeaves;
                 availedLeave= window.OptionalApprovedLeaves;
                 requstedLeave=window.OptionalRequestedLeaves;

                 {Leavedetails1.map((Leavedetail1) => {
                    if ( Leavedetail1.leave === "Halfday_Leave" &&Leavedetail1.leave_status === "Requested"
                    &&Leavedetail1.leave_type==="optional leave") {
                      requstedLeave = window.OptionalRequestedLeaves - 0.5;
                      result =Leavedetail.available_leaves - window.OptionalApprovedLeaves - requstedLeave;
               
                  }
                  if ( Leavedetail1.leave === "Halfday_Leave" &&Leavedetail1.leave_status === "Approved"
                  &&Leavedetail1.leave_type==="optional Leave") {
                    availedLeave = window.OptionalApprovedLeaves - 0.5;
                    result =Leavedetail.available_leaves - window.OptionalRequestedLeaves - availedLeave;
             
                }
                if(Leavedetail1.leave_status==="Rejected"&&Leavedetail1.leave_type==="optional leave"&&Leavedetail1.leave === "Halfday_Leave")
                 {
                  result = Leavedetail.available_leaves+window.OptionalRequestedLeaves;
                 }
                 if(Leavedetail1.leave_status==="Rejected"&&Leavedetail1.leave_type==="optional Leave"&&Leavedetail1.leave === "Fullday_Leave")
                 {
                  result = Leavedetail.available_leaves+window.OptionalApprovedLeaves;
                 }
                 

                 })};
              }


              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="center">{Leavedetail.leave_type}</TableCell>
                  <TableCell align="center">
                    {Leavedetail.financial_year}
                  </TableCell>
                  <TableCell align="center">{totalleaves}</TableCell>
                  <TableCell align="center">{availedLeave}</TableCell>
                  <TableCell align="center">{result}</TableCell>
                  <TableCell align="center">{requstedLeave}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

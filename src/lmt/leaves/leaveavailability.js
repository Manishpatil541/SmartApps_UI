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
var rr, requested,approved ;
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

  {
    Leavedetails1.map((Leavedetail1) => {
      if (Leavedetail1.leave === "Halfday_Leave") {
        rr = window.name - 0.5;
      }
      if (Leavedetail1.leave === "Fullday_Leave") {
        rr = window.name;
      }
      if (Leavedetail1.leave_status === "Requested")
      {
        console.log("rr",rr)
          requested =rr;
          approved=0;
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
              let totalleaves = 16;

              var result = Leavedetail.available_leaves - rr;

              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="center">{Leavedetail.leave_type}</TableCell>
                  <TableCell align="center">
                    {Leavedetail.financial_year}
                  </TableCell>
                  <TableCell align="center">{totalleaves}</TableCell>
                  <TableCell align="center">{approved}</TableCell>
                  <TableCell align="center">{result}</TableCell>
                  <TableCell align="center">{requested}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

//  {Leavedetails1.map((Leavedetail1) => {

//     if(Leavedetail1.leave_status==='Approved')
//     {

//         days_difference =days_difference;

//         days_difference1=0;
//     }
//     if(Leavedetail1.leave_status==='Requested')
//     {

//         days_difference1= days_difference;
//         days_difference=0;
//     }

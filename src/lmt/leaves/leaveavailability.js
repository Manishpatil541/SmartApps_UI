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

const leaveService = new LeaveService();
export default function LeaveAvailability() {
  const [Leavedetails, setLeaveDetails] = React.useState([]);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);
  // console.log(res)
  return (
    <div  style={{}}  className="table2">
      {/* <Card sx={{boxShadow:"5px 10px 18px #888888",marginRight:"300px"}}> */}
 
       <Chip label=" Leave Availability" variant="outlined"  style={{width:"240px",marginLeft: "40%",
        marginBottom:"10px",fontSize:"20px",fontWeight:"600" }} className="chip"/>
      <TableContainer component={Paper} >
        
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1", fontWeight: "600" }}>
              <TableCell sx={{ fontWeight: "600", color: "black" }}>
                Leave Type
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                 Leave Duration
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Total Leaves
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Availed Leaves
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Available Leaves
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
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
                  <TableCell>{Leavedetail.leave_type}</TableCell>
                  <TableCell align="right">{Leavedetail.duration}</TableCell>
                  <TableCell align="right">
                    {Leavedetail.total_leaves}
                  </TableCell>
                  <TableCell align="right">{Leavedetail.availed_leave}</TableCell>
                  <TableCell align="right">
                    {Leavedetail.available_leave}
                  </TableCell>
                  <TableCell align="right">
                    {Leavedetail.requested_leave}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      
      {/* </Card> */}
    </div>
  );
}

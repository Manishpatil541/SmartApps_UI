import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Typography } from "@mui/material";
import LeaveService from "../lmtservices";
import Chip from '@mui/material/Chip';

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
    <div >
       <Chip label=" Leave Availability" variant="outlined"  style={{marginLeft:"43%",width:"240px",
      marginBottom:"10px",fontSize:"20px",fontWeight:"600" }}/>
      <TableContainer component={Paper} style={{width:"800px"}}>
        {/* <Typography
          style={{
            padding: 5,
            width: "15%",
            textAlign: "center",
            marginLeft: "40%",
            fontWeight: "600",
            color: "black",
          }}
          gutterBottom
          variant="h5"
        >
          Leave Availability
        </Typography> */}
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1", fontWeight: "600" }}>
              <TableCell sx={{ fontWeight: "600", color: "black" }}>
                ID
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Duration
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Employee name
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Leave type
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Total Leaves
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
                  <TableCell>{Leavedetail.id}</TableCell>
                  <TableCell align="right">{Leavedetail.duration}</TableCell>
                  <TableCell align="right">
                    {Leavedetail.employee_name}
                  </TableCell>
                  <TableCell align="right">{Leavedetail.leave_type}</TableCell>
                  <TableCell align="right">
                    {Leavedetail.total_leaves}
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

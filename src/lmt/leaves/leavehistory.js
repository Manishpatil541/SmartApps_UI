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

const leaveService = new LeaveService();
export default function LeaveHistory() {
 
  const [Leavedetails, setLeaveDetails] = React.useState([]);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);
  // console.log(res)
  return (
    <div>
      <TableContainer component={Paper}>
        <Typography
          style={{ padding: 5,width:"15%",
          textAlign:"center",
          marginLeft:"40%",fontWeight: "600",
          color:"black",}}
          gutterBottom
          variant="h5"
        >
          Leave History
        </Typography>
        <Table sx={{ minWidth: 650}} aria-label="simple table">
          
          <TableHead>
            <TableRow sx={{backgroundColor:"#f57f17"}}>
              {/* <TableCell>Employee Name</TableCell> */}
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Employee Name</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black"}}>Leave Type</TableCell>
              <TableCell align="right" sx={{ fontWeight: "600",color:"black" }}>From Date</TableCell>
              <TableCell align="right" sx={{ fontWeight: "600",color:"black" }}>To Date</TableCell>
              <TableCell align="right" sx={{ fontWeight: "600",color:"black" }}>Leave Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: "600",color:"black" }}>comment</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {Leavedetails.map((Leavedetail) => {
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="left">
                    {Leavedetail.employee_name}
                  </TableCell>
                  <TableCell align="left">{Leavedetail.leave_type}</TableCell>
                  <TableCell align="right">{Leavedetail.from_date}</TableCell>
                  <TableCell align="right">{Leavedetail.to_date}</TableCell>
                  <TableCell align="right">{Leavedetail.leave}</TableCell>
                  <TableCell align="right">{Leavedetail.comment}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import LeaveService from "../lmtservices";
import Chip from "@mui/material/Chip";
import { Card } from "@mui/material";

const leaveService = new LeaveService();

export default function LeaveHistory() {
  const [Leavedetails, setLeaveDetails] = React.useState([]);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);
  // console.log(res

  return (
    // style={{position:'relative', top:'50px',right:'250px',
    <div style={{position:'relative', top:'50px',right:'250px' }}>
      <Card sx={{boxShadow:"5px 10px 18px #888888"}}>
    
      <Chip
        label=" Leave History"
        
        variant="outlined"
        style={{
          marginLeft: "36%",
          width: "240px",
          marginBottom: "10px",
          fontSize: "20px",
          fontWeight: "600",
          fontFamily:"raleway Regular"
          
        }}
      />
      <TableContainer component={Paper} style={{width:"1200px"}}>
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
          Leave History
        </Typography> */}

        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>
              {/* <TableCell>Employee Name</TableCell> */}
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Employee Name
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
                Leave
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                comment
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                comment1
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                comment2
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {Leavedetails.map((Leavedetail) => {
              return (
                <TableRow className="a">
                  <TableCell align="left">
                    {Leavedetail.employee_name}
                  </TableCell>
                  <TableCell align="left">{Leavedetail.leave_type}</TableCell>
                  <TableCell align="left">{Leavedetail.from_date}</TableCell>
                  <TableCell align="left">{Leavedetail.to_date}</TableCell>
                  <TableCell align="left">{Leavedetail.leave}</TableCell>
                  <TableCell align="left">{Leavedetail.comment}</TableCell>

                  
                  <TableCell align="left">{Leavedetail.comment}</TableCell>
                  <TableCell align="left">{Leavedetail.comment}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      </Card>
    </div>
  );
}

import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import LeaveService from "../lmtservices";
import Chip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";
import { Card } from "@mui/material";
import Fullday from "./fullday";
import { UserContext } from "./fullday";
import LeaveAvailability from "./leaveavailability";
// xs, extra-small: 0px
// sm, small: 600px
// md, medium: 900px
// lg, large: 1200px
// xl, extra-large: 1536px

const leaveService = new LeaveService();

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

export default function LeaveHistory() {
  const [Leavedetails, setLeaveDetails] = React.useState([]);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{}} className="table2">
      {/* <Card style={{marginRight:"160px",boxShadow:"5px 10px 18px #888888"}}>  */}
      <Grid container spacing={1}>
        <Grid item xs={12} xl={12} sm={12} lg={12} md={12}>
          <Chip
            className="chip"
            label=" Leave History"
            variant="outlined"
            style={{
              marginLeft: "40%",

              width: "240px",
              marginBottom: "10px",
              fontSize: "20px",
              fontWeight: "600",
              fontFamily: "raleway Regular",
            }}
          />
          
          <TableContainer component={Paper} className="table">
            <Table sx={{ minWidth: 650 }} aria-label="simple table" id="myTable">
              <TableHead>
                <TableRow style={{ backgroundColor: "#eceff1" }}>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600"}}
                  >
                    Leave Type
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600"}}
                  >
                    From Date
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600"}}
                  >
                    To Date
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600"}}
                  >
                    Total Leaves
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600"}}
                  >
                    Leave Status
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600"}}
                  >
                    comment
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {Leavedetails.map((Leavedetail) => {
<<<<<<< HEAD

                  const date = new Date(Leavedetail.from_date);
                  const date1 = new Date(Leavedetail.to_date);
                  var total_seconds = Math.abs(date1 - date) / 1000;
                  var days_difference = Math.floor(total_seconds / (60 * 60 * 24));

               
                   
                  return (

=======
                  const date = new Date(Leavedetail.from_date);
                  const date1 = new Date(Leavedetail.to_date);
                  var total_seconds = Math.abs(date1 - date) / 1000;
                  var days_difference = Math.floor( total_seconds / (60 * 60 * 24));
                  // console.log("jjjjjjjj",days_difference+1)
                  
                  return (
>>>>>>> 4cb9b043187db5e82ebe77ffb1223d0d7b0f6706
                    <TableRow className="a">
                      <TableCell align="center">
                        {Leavedetail.leave_type}
                      </TableCell>
                      <TableCell align="center">
                        {Leavedetail.from_date}
                      </TableCell>
<<<<<<< HEAD
                      <TableCell align="left">{Leavedetail.to_date}</TableCell>
                      <TableCell align="left">{days_difference + 1}</TableCell>
                      <TableCell align="left">
=======
                      <TableCell align="center">{Leavedetail.to_date}</TableCell>
                      <TableCell align="center">
                        {days_difference + 1}</TableCell>
                      <TableCell align="center">
>>>>>>> 4cb9b043187db5e82ebe77ffb1223d0d7b0f6706
                        {Leavedetail.leave_status}
                      </TableCell>
                      <TableCell align="center">{Leavedetail.comment}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </div>
  );
}

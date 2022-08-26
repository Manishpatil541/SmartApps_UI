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
import  LeaveAvailability from "./leaveavailability";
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
  // console.log("called")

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
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow style={{ backgroundColor: "#eceff1" }}>
                  {/* <TableCell>Employee Name</TableCell> */}
                  {/* <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
              >
                Employee Name
              </TableCell> */}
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
                    Total Leaves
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
                    comment
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {Leavedetails.map((Leavedetail) => {
 
                const  date = new Date(Leavedetail.from_date);
                const date1 = new Date(Leavedetail.to_date);
                 var total_seconds = Math.abs(date1- date) / 1000;  
                 var days_difference = Math.floor (total_seconds / (60 * 60 * 24));  
                //  <LeaveAvailability>
                //      <p>{days_difference+1}</p> 
                //    </LeaveAvailability>
                
                  return (
             
                    <TableRow className="a">
                      <TableCell align="left">
                        {Leavedetail.leave_type}
                      </TableCell>
                      <TableCell align="left">
                        {Leavedetail.from_date}
                      </TableCell>
                      <TableCell align="left">{Leavedetail.to_date}</TableCell>
                      <TableCell align="left">{days_difference+1 }</TableCell>
                      <TableCell align="left">
                        {Leavedetail.leave_status}
                      </TableCell>
                      <TableCell align="left">{Leavedetail.comment}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
        {/* </Card>  */}
      </Grid>
    </div>
  );
}

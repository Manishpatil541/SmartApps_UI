import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Grid from '@mui/material/Grid';
import LeaveService from "../lmtservices";
import Chip from "@mui/material/Chip";
import { styled } from '@mui/material/styles';
import { Card } from "@mui/material";


// xs, extra-small: 0px
// sm, small: 600px
// md, medium: 900px
// lg, large: 1200px
// xl, extra-large: 1536px

const leaveService = new LeaveService();

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}))

export default function LeaveHistory() {
  // console.log("called")
  const [Leavedetails, setLeaveDetails] = React.useState([]);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);
  // console.log(res

  return (
    <div style={{}}>
       {/* <Card style={{marginRight:"160px",boxShadow:"5px 10px 18px #888888"}}>  */}
      <Grid container spacing={1}>
        <Grid item xs={12} xl={12} sm={12} lg={12} md={12}>
      <Chip
        label=" Leave History"
        
        variant="outlined"
        style={{
          // marginLeft: "38%",
          left:"620px",
          position:"relative",
          width: "240px",
          marginBottom: "10px",
          fontSize: "20px",
          fontWeight: "600",
          fontFamily:"raleway Regular"
          
        }}
      />
      <TableContainer component={Paper}  >
       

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

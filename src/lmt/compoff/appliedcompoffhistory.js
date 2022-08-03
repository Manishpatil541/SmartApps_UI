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

const compoffservice = new LeaveService();
export default function Appliedcompoffhistory() {
  const [Compoffdetails, setCompoffDetails] = React.useState([]);

  React.useEffect(() => {
    compoffservice
      .getCompoffDetails("api/comp_off/applied_compoff_history/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);
  // console.log(res)
  return (
    <div style={{position:"relative", top:"80px"}}>
      <Card sx={{boxShadow:"5px 10px 18px #888888",padding:2,marginRight:"180px"}}>
      <Chip
        label=" Applied Compoff History"
        variant="outlined"
        style={{
          marginLeft: "40%",
          width: "270px",
          marginBottom: "10px",
          fontSize: "20px",
          fontWeight: "600",
        }}
      />
      <TableContainer component={Paper}  style={{width:"1450px"}}>
        {/* <Typography
          style={{
           textalign:"center",fontWeight: "600",
          color:"black"}}
          gutterbottom
          variant="h5"
        >
          Applied Compoff History
        </Typography> */}
        <Table sx={{ minWidth: 800 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1" }}>
              {/* <TableCell>ID</TableCell> */}
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Leave Type
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Compoff Status
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Date
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Date of Expiry
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Leave Collapsed
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                comment
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {Compoffdetails.map((Compoffdetail) => {
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  {/* <TableCell>
                    {Compoffdetail.id}
                  </TableCell> */}
                  <TableCell align="left">{Compoffdetail.leave_type}</TableCell>
                  <TableCell align="left">
                    {Compoffdetail.compoffc_status}
                  </TableCell>
                  <TableCell align="right">{Compoffdetail.date}</TableCell>
                  <TableCell align="right">
                    {Compoffdetail.date_of_expiry}
                  </TableCell>
                  <TableCell align="right">
                    {Compoffdetail.leave_collapsed}
                  </TableCell>
                  <TableCell align="right">{Compoffdetail.comment}</TableCell>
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

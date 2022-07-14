import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Typography } from "@mui/material";
import  LeaveService from '../lmtservices'

const compoffservice = new LeaveService();
export default function Compoffavailability() {
  const [Compoffdetails, setCompoffDetails] = React.useState([]);

  React.useEffect(() => {
    compoffservice
      .getCompoffDetails("api/comp_off/compoff_availability/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);
  // console.log(res)
  return (
    <div>
      <Typography
          style={{ 
          fontWeight: "600",
          textAlign:"center",
          color:"black"}}
          gutterBottom
          variant="h5"
        >
          Compoff Availability
        </Typography>

      <TableContainer component={Paper}>
      
        <Table sx={{ minWidth: 650, }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{backgroundColor:"#f57f17"}}>
              <TableCell sx={{ fontWeight: "600",color:"black" }}>Leave Type</TableCell>
              <TableCell align="right" sx={{ fontWeight: "600",color:"black" }}>Availed Compoffs</TableCell>
              <TableCell align="right" sx={{ fontWeight: "600",color:"black" }}>Available Compoffs</TableCell>
              <TableCell align="right" sx={{ fontWeight: "600",color:"black" }}>Requested Compoffs</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {Compoffdetails.map((Compoffdetail) => {
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell>
                    {Compoffdetail.leave_type}
                  </TableCell>
                  {/* <TableCell align="left">{Compoffdetail.leave_type}</TableCell> */}
                  <TableCell align="right">{Compoffdetail.applied_compoff}</TableCell>
                  <TableCell align="right">{Compoffdetail. available_Compoffs}</TableCell>
                  <TableCell align="right">{Compoffdetail.requested_compoff}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

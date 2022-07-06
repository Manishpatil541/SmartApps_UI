import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Typography } from "@mui/material";
import  CompoffService from './service'

const compoffservice = new CompoffService();
export default function Compoffavailability() {
  const [Compoffdetails, setCompoffDetails] = React.useState([]);

  React.useEffect(() => {
    compoffservice
      .getCompoffDetails("api/compoff/compoff_availability")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);
  // console.log(res)
  return (
    <div>
      <TableContainer component={Paper}>
        <Typography
          style={{ padding: 5, backgroundColor: "lightblue" }}
          gutterBottom
          variant="h5"
        >
          Compoff Availability
        </Typography>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell align="left">Leave Type</TableCell>
              <TableCell align="left">Compoff Status</TableCell>
              <TableCell align="right">Date</TableCell>
              <TableCell align="right">Date of Expiry</TableCell>
              <TableCell align="right">Compoff Requested By</TableCell>
              <TableCell align="right">Leave Collapsed</TableCell>
              <TableCell align="right">comment</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {Compoffdetails.map((Compoffdetail) => {
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell>
                    {Compoffdetail.id}
                  </TableCell>
                  <TableCell align="left">{Compoffdetail.leave_type}</TableCell>
                  <TableCell align="left">{Compoffdetail.compoffc_status}</TableCell>
                  <TableCell align="right">{Compoffdetail.date}</TableCell>
                  <TableCell align="right">{Compoffdetail.date_of_expiry}</TableCell>
                  <TableCell align="right">{Compoffdetail.compoff_requested_by}</TableCell>
                  <TableCell align="right">{Compoffdetail.leave_collapsed}</TableCell>
                  <TableCell align="right">{Compoffdetail.comment}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

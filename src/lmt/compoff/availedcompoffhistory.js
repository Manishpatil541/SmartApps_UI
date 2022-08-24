import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Card, Typography } from "@mui/material";
import  LeaveService from '../lmtservices'
import Chip from '@mui/material/Chip';


const compoffservice = new LeaveService();
export default function Availedcompoffhistory() {
  const [Compoffdetails, setCompoffDetails] = React.useState([]);

  React.useEffect(() => {
    compoffservice
      .getCompoffDetails("api/comp_off/availed_compff_history/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);
  // console.log(res)
  return (
    <div style={{position:"relative", top:"80px"}}>
      <Card sx={{ marginRight:"180px"}}>
       <Chip label=" Availed Compoff History" variant="outlined"  style={{marginLeft:"37%",width:"270px",
      marginBottom:"10px",fontSize:"20px",fontWeight:"600"}}/>
      <TableContainer component={Paper}  >
        {/* <Typography
          style={{ padding: 5,
          textalign:"center",fontWeight: "600",
          color:"black"}}
          gutterbottom
          variant="h5"
        >
          Availed Compoff History
        </Typography> */}
        <Table    >
          <TableHead>
            <TableRow sx={{backgroundColor:"#eceff1"}}>
              {/* <TableCell>ID</TableCell> */}
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Leave Type</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Total Leaves</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Approve/Rejected by</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600" ,color:"black"}}>Compoff Status</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>comment</TableCell>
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
                  <TableCell align="left">{Compoffdetail.date}</TableCell>
                  <TableCell align="left">{Compoffdetail.total_leaves}</TableCell>
                  <TableCell align="left">{Compoffdetail.compoffc_status}</TableCell>
                  <TableCell align="left">{Compoffdetail.comment}</TableCell>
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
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
export default function Compoffavailability() {
  const [Compoffdetails, setCompoffDetails] = React.useState([]);

  React.useEffect(() => {
    compoffservice
      .getCompoffavailabelDetails("api/comp_off/compoff_availability/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);
  console.log(Compoffdetails)
  return (
    <div  >
      <Card >
       <Chip label=" Compoff Availability" variant="outlined"  style={{marginLeft:"40%",width:"270px",
      marginBottom:"10px",fontSize:"20px",fontWeight:"600"}}/>
    
      <TableContainer component={Paper}   >
 
        <Table   aria-label="simple table">
          <TableHead>
            <TableRow sx={{backgroundColor:"#eceff1"}}>
              <TableCell align="center"sx={{ fontWeight: "600",color:"black" }}>Leave Type</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>Availed Compoffs</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>Available Compoffs</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>Requested Compoffs</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>Collapsed Compoffs</TableCell>
           
            </TableRow>
          </TableHead>

          <TableBody>
            {Compoffdetails.map((Compoffdetail) => {
               
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  
              >
                  <TableCell align="center">
                    Compoff
                  </TableCell>
                 
                  <TableCell align="center">{Compoffdetail.availed_compoff}</TableCell>
                  <TableCell align="center">{Compoffdetail. available_compoff}</TableCell>
                  <TableCell align="center">{Compoffdetail.requested_compoff}</TableCell>
                  <TableCell align="center">{Compoffdetail.collapsed_compoff}</TableCell>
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

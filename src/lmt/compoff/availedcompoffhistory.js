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
      .getCompoffavaliedlDetails("api/comp_off/avail_compoff/")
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
         
        <Table    >
          <TableHead>
            <TableRow sx={{backgroundColor:"#eceff1"}}>
            <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>ID</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>Date</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>Leave Type</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>Total Leaves</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>Approve/Rejected by</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600" ,color:"black"}}>Compoff Status</TableCell>
              <TableCell align="center" sx={{ fontWeight: "600",color:"black" }}>comment</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {Compoffdetails.map((Compoffdetail) => {
               const  date  =  new Date(Compoffdetail.from_date);
               const  date1  =  new Date(Compoffdetail.to_date);
               var totalseconds =  Math.abs(date1-date)/1000;
               var days = Math.floor(totalseconds/(60*60*24));
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                   <TableCell align="center">{Compoffdetail.id}</TableCell>
               
                  <TableCell align="center">{Compoffdetail.from_date + "to"+ Compoffdetail.to_date}</TableCell>
                  <TableCell align="center">{Compoffdetail.leave_type}</TableCell>
                  <TableCell align="center">{days+1} </TableCell>
                  <TableCell align="center">{Compoffdetail.total_leaves_t}</TableCell>
                 
                  <TableCell align="center">{Compoffdetail.level1_compoffc_status}</TableCell>
                  <TableCell align="center">{Compoffdetail.comment}</TableCell>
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
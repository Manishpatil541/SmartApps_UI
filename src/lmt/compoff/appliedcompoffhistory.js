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
      <Card  className="mcompofftab" >
      <Chip
        label=" Applied Compoff History"
        variant="outlined"
        style={{
          // marginLeft: "40%",
          width: "270px",
          marginBottom: "10px",
          fontSize: "20px",
          fontWeight: "600",
        }}
      />
      <TableContainer component={Paper}   >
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
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                 Date
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Leave Type
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
            Total Levaes
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Approve/Rejected By 
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
               compoff status
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                  date_of_expiry
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
               leave_collapsed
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
              console.log("date",typeof(Compoffdetail.from_date));
              var d = new Date(Compoffdetail.from_date);
              d.setMonth(d.getMonth() + 3);
              console.log("dddddd",d);
              console.log("dddddd",typeof(d));
              var cc = JSON.stringify(d);
              console.log("cccc",typeof(cc));
              var result =cc.substr(1,10);
              const  date  =  new Date(Compoffdetail.from_date);
              const  date1  =  new Date(Compoffdetail.to_date);
              var totalseconds =  Math.abs(date1-date)/1000;
              var days = Math.floor(totalseconds/(60*60*24));
              
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }} >
                 
                  <TableCell align="center">{Compoffdetail.from_date  + "      "+ "to"+ "      "+ Compoffdetail.to_date}</TableCell>
                   
               
                  <TableCell align="center">{Compoffdetail.leave_type}</TableCell>
                   
                  <TableCell align="center">{days+1}</TableCell>
                  <TableCell align="center">{ }</TableCell>
                  <TableCell align="center">{Compoffdetail.compoffc_status}</TableCell>
                  
                  <TableCell align="center">{ result}</TableCell>
                  <TableCell align="center">{Compoffdetail.leave_collapsed}</TableCell>
                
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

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
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';

const leaveService = new LeaveService();
export default function LeaveAvailability(props) {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [Leavedetails1, setLeaveDetails1] = React.useState([]);
  var days_difference ;
  // var aviledleaves=0;
  // var rsss;
  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));  
  }, []);
  // console.log(res)

  // let Leavedetail = Leavedetails.filter(data => data.leave_type === "Earned leave")
  // console.log(Leavedetail)
 
  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails1(res))
      .catch((err) => console.error(err));
  }, []);
 
  {Leavedetails1.map((Leavedetail1) => {
    
    console.log("Leavedetail1.leave_status",Leavedetail1.leave_status);
      
  
  
    const  date = new Date(Leavedetail1.from_date);
    const date1 = new Date(Leavedetail1.to_date);
     var total_seconds = Math.abs(date1- date) / 1000;  
       days_difference = Math.floor (total_seconds / (60 * 60 * 24)); 
       days_difference =days_difference+1
     

       

  // if(Leavedetail1.leave_status===Leavedetail1.leave_status)
  //   { 
  //     rsss  = totalleaves1-days_difference;
  //      console.log("requested",rsss);
  //     //  console.log("avail",avail);
  //   }

    // else if(Leavedetail1.leave_status===Leavedetail1.leave_status)
    // {
    //   rsss=days_difference-totalleaves1
    //   console.log("Appoved",rsss);
    // }

    
    //         // let availedleaves=1;

    //         // let result  = totalleaves1-availedleaves;
    //         //     //  Leavedetail.available_leaves=   totalleaves-availedleaves;
    //         //     console.log(result);
    //         //     totalleaves1=   result;

    //         //     console.log("totalleaves",totalleaves1);
          
       
    // }

   
   
   
       })}
 
  return (
    <div  style={{}}  className="table2">
      {/* <Card sx={{boxShadow:"5px 10px 18px #888888",marginRight:"300px"}}> */}
 
       <Chip label=" Leave Availability" variant="outlined"  style={{width:"240px",marginLeft: "40%",
        marginBottom:"10px",fontSize:"20px",fontWeight:"600" }} className="chip"/>
      <TableContainer component={Paper} >
        
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1", fontWeight: "600" }}>
              <TableCell sx={{ fontWeight: "600", color: "black" }}>
                Leave Type
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                 Leave Duration
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Total Leaves
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Availed Leaves
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Available Leaves
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Requested Leaves
              </TableCell>
              {/* <TableCell align="right">Requested Leaves</TableCell> */}
            </TableRow>
          </TableHead>

          <TableBody>
           
            {Leavedetails.map((Leavedetail) => {
            // console.log(Leavedetail.leave_type)
            // let availedleaves;

            // availedleaves  = Leavedetail.available_leaves-availedleaves;
            //      Leavedetail.available_leaves=   totalleaves-availedleaves;
                // console.log(availedleaves);
            //     totalleaves=   result
             
            let totalleaves;
            let availedleaves;
            let result;
            if(Leavedetail.leave_type==='Earned leave'){
              totalleaves=16;
              availedleaves=4;
              result=    Leavedetail.available_leaves-availedleaves ;
               console.log(" Leavedetail.available_leaves", Leavedetail.available_leaves);
               days_difference =days_difference+1;
            }
            else if(Leavedetail.leave_type==='Casual leave'){
              totalleaves=5;
             availedleaves=3;
             result=Leavedetail.available_leaves-availedleaves ;
            //  days_difference =days_difference+1;
            }
            

              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell>{Leavedetail.leave_type}</TableCell>
                  <TableCell align="right">{Leavedetail.financial_year}</TableCell>
                  <TableCell align="right"> {totalleaves} </TableCell>
                  <TableCell align="right">{availedleaves}</TableCell>
                  <TableCell align="right">
                  {result}
                  </TableCell>
                  <TableCell align="right">
                    {days_difference}
                  </TableCell>
                </TableRow>
              );
            })}
          
          </TableBody>
        </Table>
      </TableContainer>
      
      {/* </Card> */}
    </div>
  );
}

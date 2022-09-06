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
import Approvalhistory from '../M-Employee leaves/approvalhistory'

const leaveService = new LeaveService();
export default function LeaveAvailability(props) {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [Leavedetails1, setLeaveDetails1] = React.useState([]);
  var days_difference ;
  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));  
  }, []);
 
 
  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails1(res))
      .catch((err) => console.error(err));
  }, []);
 
  {Leavedetails1.map((Leavedetail1) => {
    const  date = new Date(Leavedetail1.from_date);
    const date1 = new Date(Leavedetail1.to_date);
     var total_seconds = Math.abs(date1- date) / 1000;  
       days_difference = Math.floor (total_seconds / (60 * 60 * 24));
       days_difference = days_difference+1;
      
        
      
      })}
      //  console.log("days_difference",days_difference)
      
      //  <Approvalhistory name="result"/>
      //  console.log("mmmmmmmmmm",name)
      const sum = Leavedetails1.reduce((accumulator, object) => {
        return accumulator + object.days_difference;
      }, 0)

      console.log("ooooo",Leavedetails1.length)

       
 
  return (
    <div  style={{}}  className="table2">
      {/* <Card sx={{boxShadow:"5px 10px 18px #888888",marginRight:"300px"}}> */}
 
       <Chip label=" Leave Availability" variant="outlined"  style={{width:"240px",marginLeft: "40%",
        marginBottom:"10px",fontSize:"20px",fontWeight:"600" }} className="chip"/>
      <TableContainer component={Paper} >
        
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eceff1", fontWeight: "600" }}>
              <TableCell align="center" sx={{ fontWeight: "600"}}>
                Leave Type
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600"}}
              >
                 Leave Duration
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600"}}
              >
                Total Leaves
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600" }}
              >
                Availed Leaves
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600" }}
              >
                Available Leaves
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600"}}
              >
                Requested Leaves
              </TableCell>
              {/* <TableCell align="right">Requested Leaves</TableCell> */}
            </TableRow>
          </TableHead>

          <TableBody>
           
            {Leavedetails.map((Leavedetail) => {
              console.log(Leavedetails)
             
             
            let totalleaves;
         
            let result;
            let Requestleave=0;
           
            if(Leavedetail.leave_type==='Earned leave')
            totalleaves=16;
          
            // result=Leavedetail.available_leaves;
             result= Leavedetail.available_leaves-days_difference ;
             console.log('kkkkkkkk',result)
           
            {
              {Leavedetails1.map((Leavedetail1) => {

                if(Leavedetail1.leave_status==='Requested')
                {
                    
                  Requestleave= days_difference;
                    days_difference=0;
                }
                
                if(Leavedetail1.leave_status==='Approved')
                {
                     
                    days_difference =days_difference;
                    Requestleave=0;
                }
               
            })}
            }

            // if(Leavedetail.leave_type==='Casual leave')
            // totalleaves=5;
            // availedleaves=0;
            // // result=Leavedetail.available_leaves;
            //  result= Leavedetail.available_leaves-days_difference ;
           
            // {
            //   {Leavedetails1.map((Leavedetail1) => {
                
            //     if(Leavedetail1.leave_status==='Approved')
            //     {
                     
            //         days_difference =days_difference;

            //         days_difference1=0;
            //     }
            //     if(Leavedetail1.leave_status==='Requested')
            //     {
                    
          
            //         days_difference1= days_difference;
            //         days_difference=0;
            //     }
            // })}
            // }
          
              return (
                <TableRow
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="center">{Leavedetail.leave_type}</TableCell>
                  <TableCell align="center">{Leavedetail.financial_year}</TableCell>
                  <TableCell align="center" > {totalleaves} </TableCell>
                  <TableCell align="center" >{days_difference}</TableCell>
                 
                  <TableCell align="center">
                  {result}
                  </TableCell>
                  <TableCell align="center">
                    {Requestleave}
                  </TableCell>
                </TableRow>
              );
            })}
          
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}







    //  {Leavedetails1.map((Leavedetail1) => {
           
            //     if(Leavedetail1.leave_status==='Approved')
            //     {
                     
            //         days_difference =days_difference;

            //         days_difference1=0;
            //     }
            //     if(Leavedetail1.leave_status==='Requested')
            //     {
                    
          
            //         days_difference1= days_difference;
            //         days_difference=0;
            //     }
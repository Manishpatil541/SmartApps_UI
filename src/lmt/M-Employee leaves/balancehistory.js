// import React from 'react'
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import Chip from '@mui/material/Chip';
// import Typography from "@mui/material/Typography"
// import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
// import LeaveService from "../lmtservices";

// const leaveService = new LeaveService();
// export default function Balancehistory(){
//   const [Leavedetails, setLeaveDetails] = React.useState([]);

//     React.useEffect(() => {
//       leaveService
//         .getLeaveDetails("api/leave_application/leave-history/")
//         .then((res) => setLeaveDetails(res))
//         .catch((err) => console.error(err));
//     }, []);
//       return(
//        <div style={{position:"relative",top:"80px"}} className="table2">
 
//      <TableContainer component={Paper} className="table">
        
//         <Table>
//           <TableHead>
//             <TableRow style={{ backgroundColor: "#eceff1" }}>
               
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
//               >
//                 From Date
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
//               >
//                 To Date
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
//               >
//                Employee Name
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
//               >
//                Employee Id
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
//               >
//                 Leave Type
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
//               >
//                Leave Available
//               </TableCell>

//             </TableRow>
//           </TableHead>
//            <TableBody>
             
//            {Leavedetails.map((Leavedetail) => {
//              return(
                       
//                         <TableRow>
//                             <TableCell sx={{ fontSize: "16px"  }}>{Leavedetail.from_date}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }} >{Leavedetail.to_date}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }} >{Leavedetail.employee_name}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}  >{Leavedetail.id}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}>{Leavedetail.leave_type}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}>2</TableCell>
                            
//                             </TableRow>
//                             )
//                               })}
//                      </TableBody> 
//           </Table>
//           </TableContainer>
//      <Button  variant="outlined"  style={{borderColor:"green",position:"relative",top:"60px ",left:"340px"}}>Approve Selected</Button>
//     <Button  variant="outlined" style={{borderColor:"blue",position:"relative",top:" 60px",left:"360px"}}   >Reject Selected</Button>
//     <Button  variant="outlined" style={{borderColor:"red",position:"relative",top:" 60px",left:"380px"}  } >Select All</Button>
  

//    </div>
//     )
// }
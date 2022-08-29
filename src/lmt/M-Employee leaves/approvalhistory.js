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
// import LeaveService from '../lmtservices'
// import { TextField } from '@mui/material';
// import moment from "moment";
// import dayjs from 'dayjs';

// const leaveService = new LeaveService();
// export default function Approvalhistory(props){
//   const [Leavedetails, setLeaveDetails] = React.useState([]);
//   const [manager_comment, setcomment] = React.useState("");
//   const [mleavedetails, setLeavedetails] = React.useState([]);
//   const [filteredData, setfilteredData] = React.useState([]);
//   React.useEffect(() => {
//     leaveService
//       .getLeaveDetails("api/leave_application/leave-history/")
//       .then((res) => setLeaveDetails(res))
//       .catch((err) => console.error(err));
//   }, []);
 
//   const postManagercomment = (id) => {

//     const data = {
//       manager_comment: manager_comment,
//       leave_status: manager_comment,
//     };

//     console.log(data)
//     leaveService
//       .patchManagerLeavescomment(id, data)
//       .then((_) => {
//         setcomment("");
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//   };

  
//     return(
//        <div  style={{top:"80px",
//        position:"relative"}} className="table2">
 
//       {/* <Box className="table1">      */}
//      <TableContainer component={Paper}  className="table" >
        
//         <Table sx={{ minWidth: 650 }} aria-label="simple table">
//           <TableHead>
//             <TableRow style={{ backgroundColor: "#eceff1" }}>
//                 <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
//               >
//              Select
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px", }}
//               >
//                 From Date
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
//               >
//                 To Date
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
//               >
//                Leave Requested By
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" ,}}
//               >
//                 Employee ID
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
//               >
//                Leave Type
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
//               >
//                Leave Status
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px", }}
//               >
//                 Total
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
//               >
//                 user Comment
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
//               >
//                 Leave Avail
//               </TableCell>
//               <TableCell
//                 align="center"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px", }}
//               >
//                 Manager Comment
//               </TableCell>
//               <TableCell
//                 align="left"
//                 sx={{ fontWeight: "600", color: "black", fontSize: "16px",}}
//               >
//                 Action
//               </TableCell>
//             </TableRow>
//           </TableHead>
//            <TableBody>
//            {Leavedetails.map((Leavedetail) => {
//              const  date = new Date(Leavedetail.from_date);
//              const date1 = new Date(Leavedetail.to_date);
//               var total_seconds = Math.abs(date1- date) / 1000;  
//               var days_difference = Math.floor (total_seconds / (60 * 60 * 24));  
              
//                        return(
//                         <TableRow>
//                             <TableCell sx={{ fontSize: "16px"  }}>-</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }} >{Leavedetail.from_date}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }} >{Leavedetail.to_date}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}  >-</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}>{Leavedetail.id}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}>{Leavedetail.leave_type}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}>{Leavedetail.leave_status}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}>{days_difference+1}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}>{Leavedetail.comment}</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}>3</TableCell>
//                             <TableCell sx={{ fontSize: "16px" }}><TextField label="comment"  onChange={(e) => setcomment(e.target.value)}/></TableCell>
//                            <TableCell>
//                             <div>
//                               <button onClick={() => postManagercomment(Leavedetail.id)} style={{ width: "80px" }}>Approve</button>
//                               <button onClick={() => postManagercomment(Leavedetail.id)} style={{ position: "relative", top: 10, width: "80px" }}>Reject</button>
//                             </div>
//                           </TableCell>
//                             </TableRow>
//                             )
//                                })}
//                      </TableBody> 
//           </Table>
//           </TableContainer>
//           {/* </Box>  */}
          
//      <Button  variant="outlined"  style={{borderColor:"green",position:"relative",top:"60px ",left:"340px"}}>Approve Selected</Button>
//     <Button  variant="outlined" style={{borderColor:"blue",position:"relative",top:" 60px",left:"360px"}}   >Reject Selected</Button>
//     <Button  variant="outlined" style={{borderColor:"red",position:"relative",top:" 60px",left:"380px"}  } >Select All</Button>
  
   
//    </div>
//     )
// }
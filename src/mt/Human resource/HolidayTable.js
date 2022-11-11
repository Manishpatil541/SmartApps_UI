// import React from 'react';
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import Box from "@mui/material/Box";
// import { Button } from '@mui/material';
// import HRService from "./hrservice";
// const leaveService = new HRService();
// function HolidayTable({getList}) {
//     const [Leavedetails, setLeaveDetails] = React.useState([]);
//     function getList() {
//         leaveService
//           .getHolidayDetails("api/holiday/")
//           .then((res) => setLeaveDetails(res))
//           .catch((err) => console.error(err));
//       }
//       React.useEffect(() => {
//         getList();
//       }, []);


//     const deleteRow = (id) => {
//         leaveService.deleteActivityRow(id);
//         getList();
        
//       };
//     return (
//         <div>
//              <Box
//         sx={{
//           width: "100%",
//           maxWidth: 1000,
//           position: "relative",
//           left: "220px",
//           top: "100px",
//           boxShadow: "5px 10px 18px #888888",
//         }}
//       >
//         <TableContainer component={Paper}>
//           <Table sx={{ minWidth: 550 }} aria-label="simple table">
//             <TableHead>
//               <TableRow sx={{ backgroundColor: "#eceff1" }}>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   S.NO
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   Holiday Name
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   Date
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   Location
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   Select
//                 </TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {Leavedetails.map((Leavedetail) => {
//                 return (
//                   <TableRow>
//                     <TableCell align="center">{Leavedetail.id}</TableCell>
//                     <TableCell align="center">{Leavedetail.holiday}</TableCell>
//                     <TableCell align="center">{Leavedetail.date}</TableCell>
//                     <TableCell align="center">{Leavedetail.location}</TableCell>
//                     <TableCell align="center">
//                       <Button
//                         variant="outlined"
//                         onClick={() => deleteRow(Leavedetail.id)}
//                       >
//                         Delete
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </Box>
//         </div>
//     );
// }

// export default HolidayTable;
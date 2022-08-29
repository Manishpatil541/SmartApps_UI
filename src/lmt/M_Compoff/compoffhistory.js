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
// import moment from "moment";
// import dayjs from 'dayjs' 
// import Fuse from "fuse.js";
// import LeaveService from "../lmtservices";
// import TextField from "@mui/material/TextField";

// const leaveService = new LeaveService();
// export default function CompoffHistory()
// {
//   const [Compoffdetails, setCompoffDetails] = React.useState([]);
//   const [manager_comment, setcomment] = React.useState("");
//   const [filteredData, setfilteredData] = React.useState([]);
//   const [options, setOptions] = React.useState({
//     level1_compoffc_status: { choices: [] },


//   });
//   console.log("Compoffdetails",Compoffdetails);
//   const getOptions = () => {
//     leaveService
//       .getmanagercompoff()
//       .then((data) => {
//         setOptions(data.options);


//       })
//       .catch((_) => "There was an error fetching data");
//   };

//   React.useEffect(() => {
//     getOptions();

//   }, []);


//   React.useEffect(() => {
//     leaveService
//       .getCompoffDetails("api/comp_off/apply_compoff/")
//       .then((res) => setCompoffDetails(res))
//       .catch((err) => console.error(err));
//   }, [])
//   const postManagercompoffcomment = (id) => {

//     const data = {
//       // manager_comment: manager_comment,
//       level1_compoffc_status: manager_comment,
//     };

//     console.log(data)
//     leaveService
//       .patchManagercompoffcomment(id, data)
//       .then((_) => {
//         setcomment("");
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//   };
 

   
//     return(
//       <div className=" ">

    
// <TableContainer component={Paper}   >
//             <Table sx={{ minWidth: 800 }} aria-label="simple table">
//               <TableHead>
//                 <TableRow sx={{ backgroundColor: "#eceff1" }}>
//                   <TableCell>S.No</TableCell>
//                   <TableCell
//                     align="center"
//                     sx={{ fontWeight: "600", color: "black" }}
//                   >
//                     From Date
//                 </TableCell>
//                   <TableCell
//                     align="center"
//                     sx={{ fontWeight: "600", color: "black" }}
//                   >
//                     To Date
//               </TableCell>
//                   <TableCell
//                     align="right"
//                     sx={{ fontWeight: "600", color: "black" }}
//                     style={{ whiteSpace: "nowrap" }}
//                   >
//                     Compoff Requested By
//               </TableCell>
//                   <TableCell
//                     align="right"
//                     sx={{ fontWeight: "600", color: "black" }}
//                     style={{ whiteSpace: "nowrap" }}
//                   >
//                     Employee Id
//               </TableCell>
//                   <TableCell
//                     align="right"
//                     sx={{ fontWeight: "600", color: "black" }}
//                     style={{ whiteSpace: "nowrap" }}
//                   >
//                     CompOff Status
//               </TableCell>
//                   <TableCell
//                     align="right"
//                     sx={{ fontWeight: "600", color: "black" }}
//                     style={{ whiteSpace: "nowrap" }}
//                   >
//                     Total Days
//               </TableCell>
//                   <TableCell
//                     align="right"
//                     sx={{ fontWeight: "600", color: "black" }}
//                     style={{ whiteSpace: "nowrap" }}
//                   >User Comment
//               </TableCell>
//                   <TableCell
//                     align="right"
//                     sx={{ fontWeight: "600", color: "black" }}
//                   >
//                     Manager Comment
//               </TableCell>
//                   <TableCell
//                     align="right"
//                     sx={{ fontWeight: "600", color: "black" }}
//                   >
//                     Action
//               </TableCell>

//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {filteredData.map((Compoffdetail) => {

//                   var d = new Date(Compoffdetail.from_date);
//                   d.setMonth(d.getMonth() + 3);

//                   var cc = JSON.stringify(d);

//                   var result = cc.substr(1, 10);
//                   const date = new Date(Compoffdetail.from_date);
//                   const date1 = new Date(Compoffdetail.to_date);
//                   var totalseconds = Math.abs(date1 - date) / 1000;
//                   var days = Math.floor(totalseconds / (60 * 60 * 24));
//                   var name = Compoffdetail.employee_name_user.split('@gmail.com');
               

                    
//                   return (

//                     <TableRow className="a">


                    
                    
//                       <TableCell align="left">{Compoffdetail.id}</TableCell>
//                       <TableCell align="center" style={{ whiteSpace: "nowrap" }}>{Compoffdetail.from_date}</TableCell>
//                       <TableCell align="center" style={{ whiteSpace: "nowrap" }}>{Compoffdetail.to_date}</TableCell>

//                       <TableCell align="center">{name}</TableCell>

//                       <TableCell align="center">{Compoffdetail.employee_name}</TableCell>
//                       <TableCell align="center">{Compoffdetail.level1_compoffc_status} </TableCell>
//                       <TableCell align="center">{days + 1}</TableCell>

//                       <TableCell align="center">{Compoffdetail.comment}</TableCell>
//                       <TableCell align="center"><TextField label="  " onChange={(e) => setcomment(e.target.value)} /></TableCell>

//                       <TableCell align="center"><div>
//                         <button onClick={() => postManagercompoffcomment(Compoffdetail.id)} style={{ width: "80px" }}>Approve</button>
//                         <button onClick={() => postManagercompoffcomment(Compoffdetail.id)} style={{ position: "relative", top: 10, width: "80px" }}>Reject</button>
//                       </div></TableCell>
                       
//                     </TableRow>
//                   );
//                 })}
//               </TableBody>
//             </Table>
//           </TableContainer>
 
      
//    </div>
//     )
// }
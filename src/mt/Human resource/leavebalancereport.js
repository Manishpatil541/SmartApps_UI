// import React, { useState, useEffect } from "react";
// import { Card } from "@mui/material";
// import Box from "@mui/material/Box";
// import InputLabel from "@mui/material/InputLabel";
// import MenuItem from "@mui/material/MenuItem";
// import FormControl from "@mui/material/FormControl";
// import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
// import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import HRService from "./hrservice";
// import Button from "@mui/material/Button";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import styles from "../consolidated.module.css";
// import data from "./data";
// import { ValueService } from "ag-grid-community";
// import json from "./jsondata.json";
// import { getMonth } from "date-fns";

// const hrservice = new HRService();
// const initialValues = {
//   location: "",
//   employeeName: "",
//   designation: "",
//   date: null,
// };

// export default function LeaveBalanceReport() {
//   const [location, setLocation] = React.useState("");
//   const [employeetype, setEmployeeType] = React.useState("");
//   const [leaveBalance, setLeaveBalane] = React.useState([]);
//   const [leavedates, setLeaveDates] = React.useState([]);
//   const [leavedates1, setLeaveDates1] = React.useState([]);
//   const [options, setOptions] = useState({
//     work_zone: { choices: [] },
//     employee_type: { choices: [] },
//   });

//   const getOptions = () => {
//     hrservice
//       .getLeavebalanceOptions()
//       .then((data) => {
//         setOptions(data.options);
//       })
//       .catch((_) => "There was an error fetching data");
//   };

//   useEffect(() => {
//     getOptions();
//   }, []);

//   useEffect(() => {
//     hrservice
//       .getLeaveBalance()
//       .then((res) => setLeaveBalane(res))
//       .catch((err) => console.log(err));
//   }, []);

//   useEffect(() => {
//     hrservice
//       .getLeaveReport()
//       .then((res) => setLeaveDates(res))
//       .catch((err) => console.log(err));
//   }, []);

//   useEffect(() => {
//     setLeaveDates1(json.EL);
//   }, []);

//   console.log('leavedates1',leavedates1)

//   const leaveBalanced = leaveBalance.filter(
//     (data) => data.work_zone === location && data.employee_type === employeetype
//   );

//   // console.log('leaveBalanced',leaveBalanced);
 
// const leavedata=leavedates.map((d) => {
//   let total =
//     (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;
//   return {
//     ...d,
//     total: total,
//   };
// });

// console.log('leavedata',leavedata)

// const a  = leavedata.map((r)=>{
//   return r.employee_name
// })

// const result = leaveBalanced.filter((d)=>d.id===a)


  
//  const a3 = leaveBalanced.map(t1 => ({...t1, ...leavedata.find(t2 => t2.employee_name === t1.id)}))
// //  console.log("asfdfaf",a3)

// // var dt = new Date();

// // let current=dt.getMonth()
// // console.log('dt',current)

// // function toMonthName(monthNumber) {
// //   const date = new Date();
// //   date.setMonth(monthNumber - 1);

// //   // 👇️ using visitor's default locale
// //   return date.toLocaleString([], {
// //     month: 'long',
// //   });
// // }

// // console.log(toMonthName(1)); // 👉️ "January"
// // console.log(toMonthName(2)); // 👉️ "February"
// // console.log(toMonthName(3)); // 👉️ "March"

// // const monthNames = ["January", "February", "March", "April", "May", "June",
// //   "July", "August", "September", "October", "November", "December"
// // ];

// // const d = new Date();
// // console.log("The current month is " + monthNames[d.getMonth()-7]);
// // console.log("The current month is " + monthNames[d.getMonth()-6]);
// // console.log("The current month is " + monthNames[d.getMonth()-5]);
// // console.log("The current month is " + monthNames[d.getMonth()-4]);
// // console.log("The current month is " + monthNames[d.getMonth()-3]);
// // console.log("The current month is " + monthNames[d.getMonth()-2]);
// // console.log("The current month is " + monthNames[d.getMonth()-1]);
// // console.log("The current month is " + monthNames[d.getMonth()]);
// // console.log("The current month is " + monthNames[d.getMonth()+1]);




 
//   return (
//     <div>
//       <label className={styles.label}>
//         <b>Select Location:</b>
//       </label>
//       <FormControl
//         className={styles.form}
//         sx={{ minWidth: 170, m: 1 }}
//         size="small"
//       >
//         <Select
//           value={location}
//           label="Age"
//           onChange={(e) => setLocation(e.target.value)}
//         >
//           {options.work_zone.choices.map((name) => (
//             <MenuItem key={name.value} value={name.value}>
//               {name.display_name}
//             </MenuItem>
//           ))}
//         </Select>
//       </FormControl>
//       <br />

//       <label className={styles.labels}>
//         <b>Employee Type:</b>
//       </label>
//       <FormControl
//         className={styles.forms}
//         sx={{ minWidth: 170, m: 1 }}
//         size="small"
//       >
//         <Select
//           value={employeetype}
//           label="Age"
//           onChange={(e) => setEmployeeType(e.target.value)}
//         >
//           {options.employee_type.choices.map((name) => (
//             <MenuItem key={name.value} value={name.value}>
//               {name.display_name}
//             </MenuItem>
//           ))}
//         </Select>
//       </FormControl>

//       <Button
//         variant="contained"
//         style={{
//           position: "relative",
//           left: "555px",
//           width: "100px",
//           top: "60px",
//         }}
//       >
//         Download
//       </Button>
//       <Box
//         sx={{
//           width: "100%",
//           maxWidth: 1500,
//           position: "relative",
//           left:'200px',
//           top: "100px",
//           boxShadow: "5px 10px 18px #888888",
//         }}
//       >
//         <TableContainer component={Paper}>
//           <Table sx={{ minWidth: 750 }} aria-label="simple table">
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
//                   Employee Id
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   Employee Name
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
//                   Employee Type
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   Gender
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   DOJ
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   April-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   may-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   June-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   July-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   July-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   August-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   September-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   October-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   Novemeber-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   December-2022
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   January-2023
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   February-2023
//                 </TableCell>
//                 <TableCell
//                   align="center"
//                   sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
//                 >
//                   March-2023
//                 </TableCell>

//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {a3.map((balancereport) => {
//                 return (
//                   <TableRow>
//                     <TableCell align="center">{balancereport.id}</TableCell>
//                     <TableCell align="center">
//                       {balancereport.employee_id}
//                     </TableCell>
//                     <TableCell align="center">
//                       {balancereport.username}
//                     </TableCell>
//                     <TableCell align="center">
//                       {balancereport.work_zone}
//                     </TableCell>
//                     <TableCell align="center">
//                       {balancereport.employee_type}
//                     </TableCell>
//                     <TableCell align="center">{balancereport.sex}</TableCell>
//                     <TableCell align="center">
//                       {balancereport.date_of_joining}
//                     </TableCell>
//                     <TableCell align="center">{balancereport.total}</TableCell>
//                   </TableRow>
//                 );
//               })}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </Box>
//     </div>
//   );
// }

// // https://codesandbox.io/s/fervent-scott-kvhhw?file=/src/App.js
// // https://stackoverflow.com/questions/70819118/react-table-how-to-merge-tables-for-specific-column-and-cell-value


import React, { useState, useEffect } from "react";
import { Card } from "@mui/material";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HRService from "./hrservice";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import styles from "../consolidated.module.css";
import data from "./data";
import { ValueService } from "ag-grid-community";
import json from "./jsondata.json";
import { getMonth } from "date-fns";

const hrservice = new HRService();
const initialValues = {
  location: "",
  employeeName: "",
  designation: "",
  date: null,
};

export default function LeaveBalanceReport() {
  const [location, setLocation] = React.useState("");
  const [employeetype, setEmployeeType] = React.useState("");
  const [leaveBalance, setLeaveBalane] = React.useState([]);
  const [leavedates, setLeaveDates] = React.useState([]);
  const [leavedates1, setLeaveDates1] = React.useState([]);
  const [options, setOptions] = useState({
    work_zone: { choices: [] },
    employee_type: { choices: [] },
  });

  const getOptions = () => {
    hrservice
      .getLeavebalanceOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  useEffect(() => {
    hrservice
      .getLeaveBalance()
      .then((res) => setLeaveBalane(res))
      .catch((err) => console.log(err));
  }, []);

  // useEffect(() => {
  //   hrservice
  //     .getLeaveReport()
  //     .then((res) => setLeaveDates(res))
  //     .catch((err) => console.log(err));
  // }, []);

  useEffect(() => {
    setLeaveDates1(json.EL);
  }, []);
  console.log('leavedates1',leavedates1)

  console.log('leaveBalance',leaveBalance)

  const leaveBalanced = leaveBalance.filter(
    (data) => data.work_zone === location && data.employee_type === employeetype
  );

  // console.log('leaveBalanced',leaveBalanced);
 
// const leavedata=leavedates.map((d) => {
//   let total =
//     (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;
//   return {
//     ...d,
//     total: total,
//   };
// });

// console.log('leavedata',leavedata)



  
 const a3 = leaveBalanced.map(t1 => ({...t1, ...leavedates1.find(t2 => t2.employee_name === t1.id)}))

 console.log('a333',a3)


 let months ;

//  a3.map((data)=>{
  
// data.months_data.map((d)=>{
//   console.log(d)
// })
//  })
 
  return (
    <div>
      <label className={styles.label}>
        <b>Select Location:</b>
      </label>
      <FormControl
        className={styles.form}
        sx={{ minWidth: 170, m: 1 }}
        size="small"
      >
        <Select
          value={location}
          label="Age"
          onChange={(e) => setLocation(e.target.value)}
        >
          {options.work_zone.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <br />

      <label className={styles.labels}>
        <b>Employee Type:</b>
      </label>
      <FormControl
        className={styles.forms}
        sx={{ minWidth: 170, m: 1 }}
        size="small"
      >
        <Select
          value={employeetype}
          label="Age"
          onChange={(e) => setEmployeeType(e.target.value)}
        >
          {options.employee_type.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Button
        variant="contained"
        style={{
          position: "relative",
          left: "555px",
          width: "100px",
          top: "60px",
        }}
      >
        Download
      </Button>
      <Box
        sx={{
          width: "100%",
          maxWidth: 1500,
          position: "relative",
          left:'200px',
          top: "100px",
          boxShadow: "5px 10px 18px #888888",
        }}
      >
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 750 }} aria-label="simple table">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#eceff1" }}>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  S.NO
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Employee Id
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Employee Name
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Location
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Employee Type
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Gender
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  DOJ
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  April-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  may-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  June-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  July-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  July-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  August-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  September-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  October-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Novemeber-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  December-2022
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  January-2023
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  February-2023
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  March-2023
                </TableCell>

              </TableRow>
            </TableHead>
            <TableBody>
              {a3.map((balancereport)=>balancereport.months_data.map((months)=>{

              console.log('mnthsss',months.entry_date)
                

                
                return (
                  <TableRow>
                    <TableCell align="center">{balancereport.id}</TableCell>
                    <TableCell align="center">
                      {balancereport.employee_id}
                    </TableCell>
                    <TableCell align="center">
                      {balancereport.username}
                    </TableCell>
                    <TableCell align="center">
                      {balancereport.work_zone}
                    </TableCell>
                    <TableCell align="center">
                      {balancereport.employee_type}
                    </TableCell>
                    <TableCell align="center">{balancereport.Gender}</TableCell>
                    <TableCell align="center">
                      {balancereport.DOJ}
                    </TableCell>
                    {/* <TableCell align="center">
                      {balancereport.DOJ}
                    </TableCell> */}
                    <TableCell align="center">{balancereport.total}</TableCell>
                  </TableRow>
                );
              }))}
             
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </div>
  );
}


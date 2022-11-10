// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import React, { useEffect, useState } from "react";
// import { Box, Card, Typography, TextField, Button, Grid } from "@mui/material";
// import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import HRService from "./hrservice";
// import classes from "../../lmt/home/Home.module.css";
// import moment from "moment";

// const hrservice = new HRService();

// const initial_values = {
//   fromdate: null,
//   todate: null,
// };

// export default function Dynamic() {
//   const [formValues, setFormvalues] = useState(initial_values);
//   const [sheets, setSheet] = useState([]);

//   const handleFormValues = (e) => {
//     setFormvalues({
//       ...formValues,
//       [e.target.name]: e.target.value,
//     });
//   };

//   function getList() {
//     hrservice
//       .getHrDetails()
//       .then((res) => setSheet(res))
//       .catch((err) => console.error(err));
//   }

//   useEffect(() => {
//     getList();
//   }, []);

//   const date = moment(formValues.fromdate).format("YYYY-MM-DD");
//   const date1 = moment(formValues.todate).format("YYYY-MM-DD");

//   let new_data = new Map();

//   for (let obj of sheets) {
//     new_data.set(obj.employee_id, obj);
//   }
//   let out = [...new_data.values()];

//   let hours;

//   var getDaysArray = function (start, end) {
//     for (
//       var arr = [], dt = new Date(start);
//       dt <= new Date(end);
//       dt.setDate(dt.getDate() + 1)
//     ) {
//       arr.push(new Date(dt));
//     }
//     return arr;
//   };
//   var daylist = getDaysArray(new Date(date), new Date(date1));
//   const b = daylist.map((v) => {
//     return moment(v).format("YYYY-MM-DD");
//   });

//   let uniqueID = [...new Set(sheets.map((id) => id.employee_id))];

//   uniqueID = uniqueID.sort((a, b) => a - b);

//   let hourss;
//   const getName = (data) => {
//     let found = sheets.find((d) => d.employee_id === data);
//     if (found) {
//       sheets.map((d) => {
//         if (d.entry_date === date && d.employee_id === data  ) {

//           hourss= d.entry_hour;
//           console.log("hourss",hourss );
//         }

//       });
//       return found["employee_name"];
//     }
//     return "";
//   };

//   const getBranch = (data) => {
//     let found = sheets.find((d) => d.employee_id === data);
//     if (found) {

//       return found["employee_branch"];
//     }
//     return "";
//   };

//   return (
//     <div>
//       <Box
//         component="form" //#f3e5f5
//         sx={{
//           "& > :not(style)": {
//             m: 0,
//             width: "46%",
//             marginLeft: "1ch",
//             marginTop: "1ch",
//           },
//         }}
//       >
//         <Grid>
//           <Typography>*From Date</Typography>
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <DesktopDatePicker
//               sx={{ fullWidth: true }}
//               variant="outlined"
//               size="small"
//               label="From Date"
//               value={formValues.fromdate}
//               onChange={(value) =>
//                 handleFormValues({ target: { name: "fromdate", value: value } })
//               }
//               renderInput={(params) => <TextField size="small" {...params} />}
//             />
//           </LocalizationProvider>
//         </Grid>

//         <Grid sx={{ position: "relative", left: "290px", bottom: "74px" }}>
//           <Typography>*To Date</Typography>
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <DesktopDatePicker
//               sx={{ fullWidth: true }}
//               variant="outlined"
//               size="small"
//               label="To Date"
//               value={formValues.todate}
//               onChange={(value) =>
//                 handleFormValues({ target: { name: "todate", value: value } })
//               }
//               renderInput={(params) => <TextField size="small" {...params} />}
//             />
//           </LocalizationProvider>
//         </Grid>
//         <Button
//           variant="outlined"
//           // onClick={addColumn}
//           sx={{
//             color: "white",
//             backgroundColor: "#20ad96",
//             maxWidth: "10%",
//             position: "relative",
//             left: "600px",
//             bottom: "120px",
//           }}
//         >
//           Download
//         </Button>
//       </Box>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead sx={{ backgroundColor: "#20ad96" }}>
//             <TableRow>
//               <TableCell align="center" className={classes.tableheads}>
//                 Employee Id
//               </TableCell>
//               <TableCell align="center" className={classes.tableheads}>
//                 Employee Name
//               </TableCell>
//               <TableCell align="center" className={classes.tableheads}>
//                 Employee Branch
//               </TableCell>
//               {b.map((k) => {
//                 return (
//                   <TableCell align="center" sx={{ whiteSpace: "nowrap" }}>
//                     {k}
//                   </TableCell>
//                 );
//               })}
//               <TableCell align="center"></TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {uniqueID.map((sheet) => {
//               // let hours;
//               // if (sheet.entry_date === b && sheet.employee_id) {
//               //   hours = sheet.entry_hour;
//               //   console.log( "hours",hours)
//               // }
//               return (
//                 <TableRow>
//                   <TableCell align="center">{sheet}</TableCell>
//                   <TableCell align="center">{getName(sheet)}</TableCell>
//                   <TableCell align="center">{getBranch(sheet)}</TableCell>
//                   <TableCell align="center">{hourss}</TableCell>
//                   {/* <TableCell align="right">{sheet.protein}</TableCell> */}
//                 </TableRow>
//               );
//             })}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </div>
//   );
// }

import * as React from "react";

import Box from "@mui/material/Box";

import { DataGrid, GridColDef, GridValueGetterParams } from "@mui/x-data-grid";

const columns: GridColDef[] = [
  {
    field: "employee_id",

    headerName: "ID",

    width: 150,

    editable: true,
  },

  {
    field: "employee_name",

    headerName: "Name",

    width: 150,

    editable: true,
  },

  {
    field: "employee_branch",

    headerName: "Branch",

    width: 110,

    editable: true,
  },

  {
    field: "2022-11-09",

    headerName: "2022-11-09",

    width: 110,

    editable: true,
  },

  {
    field: "2022-11-10",

    headerName: "2022-11-10",

    width: 110,

    editable: true,
  },

  {
    field: "2022-11-11",

    headerName: "2022-11-11",

    width: 110,

    editable: true,
  },
];

const data = [
  {
    id: 17,

    employee_id: 26,

    employee_name: "suni01",

    employee_branch: "Europe",

    entry_hour: 9,

    entry_date: "2022-11-09",
  },

  {
    id: 16,

    employee_id: 20,

    employee_name: "jnanesh",

    employee_branch: "India",

    entry_hour: 10,

    entry_date: "2022-11-10",
  },

  {
    id: 12,

    employee_id: 22,

    employee_name: "john",

    employee_branch: "India",

    entry_hour: 6,

    entry_date: "2022-11-08",
  },

  {
    id: 13,

    employee_id: 17,

    employee_name: "vivek",

    employee_branch: "India",

    entry_hour: 8,

    entry_date: "2022-11-11",
  },

  {
    id: 18,

    employee_id: 26,

    employee_name: "suni01",

    employee_branch: "Europe",

    entry_hour: 7,

    entry_date: "2022-11-08",
  },

  {
    id: 19,

    employee_id: 26,

    employee_name: "suni01",

    employee_branch: "Europe",

    entry_hour: 9,

    entry_date: "2022-11-10",
  },

  {
    id: 20,

    employee_id: 26,

    employee_name: "suni01",

    employee_branch: "Europe",

    entry_hour: 5,

    entry_date: "2022-11-11",
  },

  {
    id: 15,

    employee_id: 17,

    employee_name: "vivek",

    employee_branch: "India",

    entry_hour: 9,

    entry_date: "2022-11-08",
  },

  {
    id: 21,

    employee_id: 17,

    employee_name: "vivek",

    employee_branch: "India",

    entry_hour: 5,

    entry_date: "2022-11-09",
  },

  {
    id: 22,

    employee_id: 17,

    employee_name: "vivek",

    employee_branch: "India",

    entry_hour: 6,

    entry_date: "2022-11-10",
  },

  {
    id: 23,

    employee_id: 20,

    employee_name: "jnanesh",

    employee_branch: "India",

    entry_hour: 6,

    entry_date: "2022-11-08",
  },

  {
    id: 24,

    employee_id: 20,

    employee_name: "jnanesh",

    employee_branch: "India",

    entry_hour: 3,

    entry_date: "2022-11-09",
  },

  {
    id: 25,

    employee_id: 20,

    employee_name: "jnanesh",

    employee_branch: "India",

    entry_hour: 7,

    entry_date: "2022-11-11",
  },

  {
    id: 26,

    employee_id: 22,

    employee_name: "john",

    employee_branch: "India",

    entry_hour: 9,

    entry_date: "2022-11-09",
  },

  {
    id: 27,

    employee_id: 22,

    employee_name: "john",

    employee_branch: "India",

    entry_hour: 4,

    entry_date: "2022-11-10",
  },

  {
    id: 28,

    employee_id: 22,

    employee_name: "john",

    employee_branch: "India",

    entry_hour: 8,

    entry_date: "2022-11-11",
  },
];

export default function Dynamic() {
  const uniqueEmployeeId = [...new Set(data.map((d) => d.employee_id))];

  console.log(uniqueEmployeeId);

  const rows = uniqueEmployeeId.map((id) => {
    const employee_data = data.find((d) => d.employee_id === id);
    // console.log('employee_data',employee_data)

    const datewise_data_list = data.filter((d) => d.employee_id === id);
    // console.log('datewise_data_list',datewise_data_list)

    const datewise_data = Object.assign(
      {},

      ...datewise_data_list.map((d) => {
        return {
          [d.entry_date]: d.entry_hour,
        };
      })
    );

    return {
      id: id,

      employee_id: id,

      employee_name: employee_data.employee_name,

      employee_branch: employee_data.employee_branch,

      ...datewise_data,
    };
  });

  console.log(rows);

  return (
    <Box sx={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
        disableSelectionOnClick
        experimentalFeatures={{ newEditingApi: true }}
      />
    </Box>
  );
}

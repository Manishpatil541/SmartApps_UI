import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'firstName', headerName: 'First name', width: 130 },
  { field: 'lastName', headerName: 'Last name', width: 130 },
  // {
  //   field: 'age',
  //   headerName: 'Age',
  //   type: 'number',
  //   width: 90,
  // },
  // {
  //   field: 'fullName',
  //   headerName: 'Full name',
  //   description: 'This column has a value getter and is not sortable.',
  //   sortable: false,
  //   width: 160,
  //   valueGetter: (params) =>
  //     `${params.row.firstName || ''} ${params.row.lastName || ''}`,
  // },

  // { field: "project", headerName: "Project", width: 130 },
  // { field: "project code", headerName: "Project code", width: 130 },

  // { field: "part no", headerName: "Part No", width: 130 },
  // { field: "activities", headerName: "Activities", width: 130 },
  // { field: "est.hours", headerName: "Est.hours", width: 130 },
  // { field: "start date", headerName: "Start Date", width: 130 },
  // { field: "end date", headerName: "End Date", width: 130 },
  // { field: "status", headerName: "Status", width: 130 },
  // { field: "monday", headerName: "Monday", width: 130 },
  // { field: "tuesday", headerName: "Tuesday", width: 130 },
  // { field: "wednesday", headerName: "Wednesday", width: 130 },
  // { field: "thursday", headerName: "Thursday", width: 130 },
  // { field: "friday", headerName: "Friday", width: 130 },
  // { field: "saturday", headerName: "Saturday", width: 130 },
  // { field: "sunday", headerName: "Sunday", width: 130 },
  // { field: "total", headerName: "Total", width: 130 },
  // { field: "action", headerName: "Action", width: 130 },
 


];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  // { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  // { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  // { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  // { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  // { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  // { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  // { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  // { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

export default function Date() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        // checkboxSelection
      />
    </div>
  );
}



// import * as React from "react";
// import PropTypes from "prop-types";
// import Tabs from "@mui/material/Tabs";
// import Tab from "@mui/material/Tab";
// import Typography from "@mui/material/Typography";
// import Box from "@mui/material/Box";
// import Field from "./field";
// import { DataGrid } from "@mui/x-data-grid";

// function TabPanel(props) {
//   const { children, value, index, ...other } = props;

//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`simple-tabpanel-${index}`}
//       aria-labelledby={`simple-tab-${index}`}
//       {...other}
//     >
//       {value === index && (
//         <Box sx={{ p: 3 }}>
//           <Typography>{children}</Typography>
//         </Box>
//       )}
//     </div>
//   );
// }

// TabPanel.propTypes = {
//   children: PropTypes.node,
//   index: PropTypes.number.isRequired,
//   value: PropTypes.number.isRequired,
// };

// function a11yProps(index) {
//   return {
//     id: `simple-tab-${index}`,
//     "aria-controls": `simple-tabpanel-${index}`,
//   };
// }

// const columns = [
//   // { field: 'id', headerName: 'ID', width: 70 },
//   // { field: 'firstName', headerName: 'First name', width: 130 },
//   { field: "project", headerName: "Project", width: 130 },
//   { field: "project code", headerName: "Project code", width: 130 },

//   { field: "part no", headerName: "Part No", width: 130 },
//   { field: "activities", headerName: "Activities", width: 130 },
//   { field: "est.hours", headerName: "Est.hours", width: 130 },
//   { field: "start date", headerName: "Start Date", width: 130 },
//   { field: "end date", headerName: "End Date", width: 130 },
//   { field: "status", headerName: "Status", width: 130 },
//   { field: "monday", headerName: "Monday", width: 130 },
//   { field: "tuesday", headerName: "Tuesday", width: 130 },
//   { field: "wednesday", headerName: "Wednesday", width: 130 },
//   { field: "thursday", headerName: "Thursday", width: 130 },
//   { field: "friday", headerName: "Friday", width: 130 },
//   { field: "saturday", headerName: "Saturday", width: 130 },
//   { field: "sunday", headerName: "Sunday", width: 130 },
//   { field: "total", headerName: "Total", width: 130 },
//   { field: "action", headerName: "Action", width: 130 },
 
// ];

// const rows = [
//   { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  
// ];

// export default function Date() {
//   const [value, setValue] = React.useState(0);

//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };

//   return (
//     <Box sx={{ width: "100%" }}>
//       <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
//         <Tabs
//           value={value}
//           onChange={handleChange}
//           aria-label="basic tabs example"
//         >
//           <Tab label="04/02/2022 to 10/07/2022" {...a11yProps(0)} />
//           {/* <Tab label="Item Two" {...a11yProps(1)} /> */}
//           {/* <Tab label="Item Three" {...a11yProps(2)} /> */}
//         </Tabs>
//       </Box>

//       <TabPanel value={value} index={0}>
//         <Field />
//         <div style={{ height: 300, width: "100%", marginTop: "30px" }}>
//           <DataGrid
//             rows={rows}
//             columns={columns}
//             // pageSize={5}
//             rowsPerPageOptions={[5]}
//             // checkboxSelection
//           />
//         </div>
//       </TabPanel>
//       <TabPanel value={value} index={1}>
//         Item Two
//       </TabPanel>
//       <TabPanel value={value} index={2}>
//         Item Three
//       </TabPanel>
//     </Box>
//   );
// }



// import "bootstrap/dist/css/bootstrap.min.css";
// import React, { useEffect, useState } from "react";
// import Select from "@mui/material/Select";
// import Box from "@mui/material/Box";
// import InputLabel from "@mui/material/InputLabel";
// import FormControl from "@mui/material/FormControl";
// import TextField from "@mui/material/TextField";
// import Button from "@mui/material/Button";


// const userData = [
//   { name: "Jeevan" },
//   { name: "Manish" },
//   { name: "Prince" },
//   { name: "Arti" },
//   { name: "rahul" },
// ];

// function BlockApp() {
//   const [users, setUsers] = useState([]);

//   console.log(users);

//   useEffect(() => {
//     setUsers(userData);
//   }, []);

//   return (
//     <div className="container my-4" style={{ width: "500px" }}>
//       <div
//         style={{
//           display: "flex",
//           flexDirection: "row",
//           justifyContent: "center",
//           alignItems: "center ",
//         }}
//       >
//         <InputLabel sx={{ fontWeight: "bold" }} id="demo-simple-select-label">
//           Block TimeSheet For All Employees:
//         </InputLabel>

//         <Button
//           sx={{ marginTop: "3%", marginLeft: "5%" }}
//           variant="contained"
//           color="error"
//         >
//            Block
//         </Button>
//       </div>
//     </div>
//   );
// }

// export default BlockApp;


import * as React from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { data } from "./data.js";
import { List, ListItemText } from "@mui/material";
import { CustomFooterTotalComponent } from "./customFooter.js";
import ServicePage from "./TS-SettingServicePage";


const timesheetService = new ServicePage();

export default function ControlledFilters() {
  const [timeSheetData, setTimeSheetData] = React.useState([]);

  const getTimesheet = () => {
    timesheetService.getTimesheet().then((data) => setTimeSheetData(data));
  };

  const [total, setTotal] = React.useState(0);

  React.useEffect(() => {
    getTimesheet();
  }, []);

  const columns1 = [
    {
      field: "entry_date",
      headerName: "Date",
      headerClassName: "super-app-theme--header",
      width: 140,
      editable: true,
    },
    {
      field: "entry_hour",
      headerName: "Entry Hours",
      headerClassName: "super-app-theme--header",
      width: 130,
      editable: true,
    },
  ];

  let rows = [];

  timeSheetData.forEach((d) => {
    d.timesheet_data.forEach((dayData) => {
      rows.push({
        id: dayData.id,
        project_id: d.project_id,
        project_name: d.project_id_name,
        employee_name: d.employee_name,
        project_code_assign_id: d.project_code_assign_id_name,
        entry_date: dayData.entry_date,
        
        entry_hour: dayData.entry_hour,
        activity: d.activity_name,
        project_part_id: d.project_part_id_name,
        entry_description: dayData.entry_description,
      });
    });
  });

  const columns = [
    {
      field: "totalAmount",
      headerName: "Total Amount",
      type: "number",
      width: 140,
      align: "left"
    },
    {
      field: "orderCreatedAt",
      headerName: "Order Created At",
      type: "date",
      width: 140,
      align: "left"
    }
  ];

  const [filterModel, setFilterModel] = React.useState({
    items: [
      {
        columnField: "totalAmount",
        operatorValue: ">",
        value: " "
      }
    ]
  });

  return (
    <div style={{ height: 400, width: "100%" }}>
      <DataGrid
        // rows={rows}
        columns={columns}
        rows={data}
        filterModel={filterModel}
        onFilterModelChange={(newFilterModel) => setFilterModel(newFilterModel)}
        components={{
          Toolbar: GridToolbar,
          Footer: CustomFooterTotalComponent
        }}
        componentsProps={{
          footer: { total }
        }}
        onStateChange={(state) => {
          const visibleRows = state.filter.visibleRowsLookup;
          let visibleItems = [];
          for (const [id, value] of Object.entries(visibleRows)) {
            if (value === true) {
              visibleItems.push(id);
            }
          }
          const res = data.filter((item) => visibleItems.includes(item.id));
          const total = res
            .map((item) => item.totalAmount)
            .reduce((a, b) => a + b, 0);
          setTotal(total);
        }}
      />
    </div>
  );
}


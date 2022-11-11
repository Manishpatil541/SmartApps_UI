import * as React from "react";

import Box from "@mui/material/Box";
import LeaveService from "./ManagerServicePage";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";

const leaveService = new LeaveService();

const columns = [
  {
    field: "entry_date",
    headerName: "Date",
    width: 130,
    editable: true,
  },
  {
    field: "entry_day",
    headerName: "Day",
    width: 130,
    editable: true,
  },
  {
    field: "project_name",
    headerName: "Project Name",
    width: 160,
    editable: true,
  },
  {
    field: "project_id",
    headerName: "Project ID",
    width: 100,
    editable: true,
  },
  {
    field: "project_code_assign_id",
    headerName: "Project Code",
    width: 180,
    editable: true,
  },
  {
    field: "project_part_id",
    headerName: "Part No",
    width: 100,
    editable: true,
  },
  {
    field: "employee_name",
    headerName: "Employee Name",
    width: 150,
    editable: true,
  },

  {
    field: "activity",
    headerName: "Activity",
    width: 150,
    editable: true,
  },
  {
    field: "entry_description",
    headerName: "Entry Description",
    width: 180,
    editable: true,
  },
  {
    field: "entry_hour",
    headerName: "Hours",
    width: 130,
    editable: true,
  },
];

export default function DataGridDemo() {
  const [timeSheetData, setTimeSheetData] = React.useState([]);

  const getTimesheet = () => {
    leaveService.getTimesheet().then((data) => setTimeSheetData(data));
  };

  React.useEffect(() => {
    getTimesheet();
  }, []);

  const getDay = (dt) => {
    let date = new Date(dt);
    let day = date.toLocaleString("en-us", { weekday: "long" });
    return day
  };
  // console.log(getDay("01/05/2020"));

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
        entry_day: getDay(dayData.entry_date),
        entry_hour: dayData.entry_hour,
        activity: d.activity_name,
        project_part_id: d.project_part_id_name,
        entry_description: dayData.entry_description,
      });
    });
  });

   return (
    <Box sx={{ height: 450, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5]}
        checkboxSelection
        disableSelectionOnClick
        experimentalFeatures={{ newEditingApi: true }}
        components={{ Toolbar: GridToolbar }}
      />
    </Box>
  );
}

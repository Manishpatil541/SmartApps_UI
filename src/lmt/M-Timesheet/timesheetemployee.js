import React from "react";
import { Card, Typography, Box, TextField, TextareaAutosize } from "@mui/material";
import LeaveService from "../lmtservices";
import Chip from "@mui/material/Chip";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import moment from "moment";
export default function Timesheetemployee() {
  const curr = new Date(); // get current date

  const first = curr.getDate() - curr.getDay(); // First day is the day of the month - the day of the week

  const last = first + 7; // last day is the first day + 6

  const firstday = new Date(curr.setDate(first + 1)).toUTCString();
  const firstday1 = new Date(curr.setDate(first - 6)).toUTCString();
  const newDate = moment(firstday).format("YYYY-MM-DD");

  const newDate1 = moment(firstday1).format("YYYY-MM-DD");
  console.log("n1", newDate1);
  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 100,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "employee_name_user",
      headerName: "Employee name",
      width: 200,
      headerAlign: "center",
      align: "center"
    },
    {
      headerName: newDate,
      width: 200,
      headerAlign: "center",
      align: "center"
    },
    {
      headerName: newDate1,
      width: 200,
      headerAlign: "center",
      align: "center"
    }
  ];
  const rows = {};

  return (
    <div>
      <Box sx={{ height: 400, width: "100%" ,position:"relative",top:"78px"}}>
        <DataGrid
          components={{
            Toolbar: GridToolbar
          }}
          rows={rows}
          columns={columns}
          pageSize={4}
          rowsPerPageOptions={[1]}
        />
      </Box>

      
    </div>
  );
}
